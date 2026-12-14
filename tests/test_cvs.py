from copy import deepcopy
from hashlib import sha256
import json
import re
from html import escape, unescape
from html.parser import HTMLParser
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
from unicodedata import normalize
from pypdf import PdfReader
import yaml

from scripts.build_cvs import (
    CV_FILENAME, DEFAULT, ROOT, compose, load_variants, publish_artifacts, read_yaml, validate_artifacts,
)


class Links(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.links = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self.links.append(dict(attrs))


class VisibleText(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.parts = []
        self.feed(html)
        self.close()

    def handle_data(self, data):
        self.parts.append(data)

    @property
    def text(self):
        return " ".join("".join(self.parts).split())


class CompositionTests(unittest.TestCase):
    def setUp(self):
        self.source = read_yaml(ROOT / "Tran_Quoc_Truong_CV.yaml")
        self.roles, self.documents = load_variants()
        self.role = deepcopy(self.roles[DEFAULT])

    def test_shared_facts_and_role_priorities(self):
        facts = self.source["facts"]
        for document in self.documents.values():
            cv = document["cv"]
            self.assertEqual({key: cv[key] for key in self.source["cv"]}, self.source["cv"])
            sections = cv["sections"]
            self.assertEqual(sections["education"], list(facts["education"].values()))
            for entry, fact in zip(sections["experience"], facts["experience"].values(), strict=True):
                self.assertEqual({k: v for k, v in entry.items() if k != "highlights"},
                                 {k: v for k, v in fact.items() if k != "highlights"})
                self.assertEqual(entry["company"], "FPT Software")
            self.assertEqual(len(sections["summary"]), 2)
            self.assertCountEqual(sections["achievements"], facts["achievements"].values())
        self.assertEqual(set(self.documents), {DEFAULT})
        self.assertEqual([project["id"] for project in self.role["projects"]],
                         ["omni-agent", "coding-kit", "apit", "vision-research"])
        self.assertIn("Agentic SDLC", " ".join(self.role["summary"]))
        self.assertIn("pre-production", self.documents[DEFAULT]["cv"]["sections"]["featured_projects"][0]["summary"])
        self.assertEqual(self.source["facts"]["achievements"]["hackathon"]["name"],
                         "2nd Runner-up (3rd Place) — IVS Hackathon 2026")

    def test_role_evidence_is_not_repeated_and_history_is_neutral(self):
        for key, role in self.roles.items():
            with self.subTest(role=key):
                self.assertTrue({"iqp", "banking"}.isdisjoint(
                    {project["id"] for project in role["projects"]}))
                selections = {entry["id"]: entry["highlights"] for entry in role["experience"]}
                self.assertEqual(selections["ai-engineer"],
                                 ["enterprise-context", "agent-assurance", "solution-ownership"])
                self.assertEqual(selections["ivs"],
                                 ["regression-reliability", "data-integrity", "automation-feasibility"])
                position = self.documents[key]["cv"]["sections"]["experience"][0]["position"]
                self.assertNotIn("Previously", position)
                self.assertEqual(position, "AI Engineer")
        facts = self.source["facts"]
        self.assertEqual(self.roles[DEFAULT]["name"], "AI Engineer")
        self.assertIn("from scratch", facts["experience"]["ai-engineer"]["highlights"]["solution-ownership"])
        self.assertIn("Agent Test Agent", facts["achievements"]["hackathon"]["summary"])
        self.assertIn("pgvector", facts["technical_skills"]["agents"]["details"])
        self.assertNotIn("vision", facts["technical_skills"])
        self.assertIn("Coolify", facts["technical_skills"]["delivery"]["details"])
        self.assertIn("Cloudflare Tunnel", facts["technical_skills"]["delivery"]["details"])
        self.assertIn("revision-aware", facts["featured_projects"]["omni-agent"]["highlights"]["bullet-5"])
        self.assertIn("traceable context", facts["experience"]["ai-engineer"]["highlights"]["enterprise-context"])
        self.assertIn("structured API test generation", facts["featured_projects"]["apit"]["highlights"]["bullet-2"])
        self.assertTrue(all(entry.get("degree") for entry in facts["education"].values()))

    def test_public_employment_and_award_naming(self):
        facts = self.source["facts"]
        self.assertEqual(facts["experience"]["ivs"]["position"], "Automation Tester")
        self.assertEqual(facts["experience"]["fsa"]["position"], "Full-Stack Developer Intern")
        self.assertNotIn("IVS", facts["featured_projects"]["banking"]["summary"])
        self.assertEqual(facts["achievements"]["solution-day"]["name"],
                         "Golden Solution Prize (1st Place) — IVS Solution Day 2.0 2026")
        self.assertIn("Flezi Polaris", facts["achievements"]["solution-day"]["summary"])
        self.assertNotIn("Nova4Test", facts["achievements"]["hackathon"]["summary"])
        self.assertIn("The team received the award", facts["achievements"]["hackathon"]["summary"])

    def test_separate_employment_entries_and_education_template(self):
        document = self.documents[DEFAULT]
        entries = document["cv"]["sections"]["experience"]
        self.assertEqual([(e["position"], e["start_date"], e["end_date"]) for e in entries], [
            ("AI Engineer", "2026-12", "present"),
            ("Automation Tester", "2024-12", "2026-12"),
            ("Full-Stack Developer Intern", "2024-09", "2024-12"),
        ])
        self.assertEqual(entries[0]["summary"], "AI engineering work completed Feb–Sep 2026, before the formal Dec 2026 appointment.")
        self.assertEqual([len(entry["highlights"]) for entry in entries], [3, 3, 1])
        bullets = [bullet for entry in entries for bullet in entry["highlights"]]
        self.assertEqual(len(bullets), len(set(bullets)))
        for bullet in bullets:
            for project in ("IQP", "ATA", "Flezi Polaris", "Omni-Agent"):
                self.assertNotIn(project, bullet)
        self.assertTrue(all(bullet not in project["highlights"]
                            for bullet in bullets
                            for project in document["cv"]["sections"]["featured_projects"]))
        template = document["design"]["templates"]["education_entry"]
        self.assertIsNone(template["degree_column"])
        self.assertEqual(template["main_column"].splitlines()[:2],
                         ["**INSTITUTION**", "DEGREE_WITH_AREA"])

    def test_oil_and_gas_experience_uses_domain_only(self):
        for document in self.documents.values():
            entries = document["cv"]["sections"]["experience"]
            qa = next(entry for entry in entries if entry["position"] == "Automation Tester")
            regression = qa["highlights"][0]
            for value in ("oil and gas", "selective reruns", "CI/CD"):
                self.assertIn(value, regression)
            self.assertIn("banking", qa["highlights"][1])
            self.assertIn("pre-sales", qa["highlights"][2])

    def test_unknown_and_duplicate_references_fail(self):
        for field in ("skills", "achievements"):
            for ids in (["removed-fact"], [self.role[field][0]] * 2, []):
                with self.subTest(field=field, ids=ids):
                    role = deepcopy(self.role)
                    role[field] = ids
                    with self.assertRaises((KeyError, ValueError)):
                        compose(self.source, role)
        for field in ("experience", "projects"):
            for references in ([{"id": "removed-fact", "highlights": ["missing"]}],
                               [self.role[field][0]] * 2,
                               [{**self.role[field][0], "highlights": ["missing"]}],
                               [{**self.role[field][0], "highlights": [self.role[field][0]["highlights"][0]] * 2}]):
                with self.subTest(field=field, references=references):
                    role = deepcopy(self.role)
                    role[field] = references
                    with self.assertRaises((KeyError, ValueError)):
                        compose(self.source, role)

    def test_bad_yaml_and_missing_roles_fail(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            path = root / "Tran_Quoc_Truong_CV.yaml"
            for content in ("id: first\nid: overwritten\n", "id: [broken"):
                path.write_text(content)
                with self.assertRaises((ValueError, yaml.YAMLError)):
                    read_yaml(path)
            path.write_text("{}")
            with self.assertRaises(FileNotFoundError):
                load_variants(root)

    def test_unexpected_output_filename_fails(self):
        invalid = {**self.role, "filename": "unexpected"}
        with patch("scripts.build_cvs.read_yaml", side_effect=[self.source, invalid]):
            with self.assertRaisesRegex(ValueError, "Unexpected output filename"):
                load_variants()


class PublicationTests(unittest.TestCase):
    def test_stale_artifacts_removed_and_canonical_files_preserved(self):
        with tempfile.TemporaryDirectory() as temporary:
            staging, output = Path(temporary) / "staging", Path(temporary) / "output"
            staging.mkdir()
            output.mkdir()
            current = {"resumes.json": "[]"}
            stale = []
            for suffix in (".pdf", ".yaml", ".html", ".md", ".typ", "_1.png", "_2.png"):
                current[f"{CV_FILENAME}{suffix}"] = "new canonical resume"
                for retired in ("AI_Engineer", "AI_Engineer_General", "AI_Quality_Engineer",
                                "Applied_AI_Engineer", "Automation_Tester", "Retired_Role"):
                    stale.append(f"Tran_Quoc_Truong_{retired}{suffix}")
            stale.append(f"{CV_FILENAME}_3.png")
            for name, content in current.items():
                (staging / name).write_text(content)
                (output / name).write_text("old")
            for name in stale + ["notes.md", "Tran_Quoc_Truong_notes.txt"]:
                (output / name).write_text("keep unless generated")
            (output / "Tran_Quoc_Truong_directory.pdf").mkdir()
            publish_artifacts(staging, output)
            for name, content in current.items():
                self.assertEqual((output / name).read_text(), content)
            self.assertTrue(all(not (output / name).exists() for name in stale))
            self.assertEqual((output / "notes.md").read_text(), "keep unless generated")
            self.assertTrue((output / "Tran_Quoc_Truong_notes.txt").is_file())
            self.assertTrue((output / "Tran_Quoc_Truong_directory.pdf").is_dir())

    def test_copy_failure_does_not_prune_existing_artifacts(self):
        with tempfile.TemporaryDirectory() as temporary:
            staging, output = Path(temporary) / "staging", Path(temporary) / "output"
            staging.mkdir()
            output.mkdir()
            (staging / "resumes.json").write_text("[]")
            previous = output / "Tran_Quoc_Truong_Retired_Role.pdf"
            previous.write_text("previous resume")
            with patch("scripts.build_cvs.shutil.copyfile", side_effect=OSError("copy failed")):
                with self.assertRaisesRegex(OSError, "copy failed"):
                    publish_artifacts(staging, output)
            self.assertEqual(previous.read_text(), "previous resume")


class BuiltSiteTests(unittest.TestCase):
    def test_public_profile_uses_catalog_facts_and_direct_footer_email(self):
        source = read_yaml(ROOT / "Tran_Quoc_Truong_CV.yaml")
        facts = source["facts"]
        email = source["cv"]["email"]
        for page in ("index.html", "cv/index.html"):
            with self.subTest(page=page):
                raw_html = (ROOT / "dist" / page).read_text()
                text = VisibleText(raw_html).text
                for entry in facts["experience"].values():
                    self.assertIn(entry["position"], text)
                    if entry.get("summary"):
                        self.assertIn(entry["summary"], text)
                    for highlight in entry["highlights"].values():
                        self.assertIn(highlight, text)
                for entry in facts["education"].values():
                    self.assertIn(entry["institution"], text)
                    self.assertIn(f'{entry["degree"]} in {entry["area"]}', text)
                skills = facts["technical_skills"]
                expected_labels = [skill["label"] for skill in skills.values()]
                for label in expected_labels:
                    self.assertIn(label, text)
                for skill in skills.values():
                    for item in skill["details"].split(","):
                        self.assertIn(item.strip(), text)
                for award in facts["achievements"].values():
                    self.assertIn(award["name"], text)
                footer = unescape(raw_html).split("<footer", 1)[1]
                direct_email = footer.split("<!--email_off-->", 1)[1].split("<!--/email_off-->", 1)[0]
                self.assertIn(f'href="mailto:{email}"', direct_email)
                self.assertIn(email, direct_email.split(">", 1)[1])

    def test_public_copy_has_no_vietnamese_diacritics(self):
        # English public copy must not contain Vietnamese-accented letters.
        pattern = re.compile(r"[àáâãăđèéêìíĩòóôõơùúũưý\u1ea0-\u1ef9]", re.IGNORECASE)
        dist = ROOT / "dist"
        html_pages = sorted(dist.rglob("*.html"))
        self.assertTrue(html_pages, "No built HTML pages found")
        for path in html_pages:
            with self.subTest(path=path.relative_to(dist)):
                text = normalize("NFC", unescape(path.read_text(encoding="utf-8")))
                self.assertNotRegex(text, pattern, f"Non-English diacritics in {path.relative_to(dist)}")

        for filename in (f"cv/{CV_FILENAME}.md", f"cv/{CV_FILENAME}.yaml", f"{CV_FILENAME}.yaml"):
            with self.subTest(path=filename):
                text = normalize("NFC", (dist / filename).read_text(encoding="utf-8"))
                self.assertNotRegex(text, pattern, f"Non-English diacritics in {filename}")

        pdf_path = dist / "cv" / f"{CV_FILENAME}.pdf"
        for number, page in enumerate(PdfReader(pdf_path).pages, start=1):
            with self.subTest(pdf_page=number):
                self.assertNotRegex(normalize("NFC", page.extract_text()), pattern,
                                    f"Non-English diacritics on CV PDF page {number}")

    def test_public_award_labels_preserve_rank_and_event_names(self):
        for page in ("index.html", "cv/index.html", f"cv/{CV_FILENAME}.html"):
            with self.subTest(page=page):
                raw_html = (ROOT / "dist" / page).read_text()
                text = VisibleText(raw_html).text
                self.assertIn("Second Prize", text)
                self.assertIn("IVS Hackathon 2026", text)
                self.assertIn("IVS Solution Day 2.0 2026", text)
                if page == "cv/index.html":
                    self.assertRegex(raw_html, r">\s*Second Prize\s*</span>")

    def test_homepage_polish_preserves_evidence_and_balanced_skills(self):
        home = (ROOT / "dist" / "index.html").read_text()
        self.assertIn("AI Engineer & AI Quality Engineer", VisibleText(home).text)
        self.assertIn("Agentic SDLC", VisibleText(home).text)
        self.assertIn("https://github.com/truong51972/coding-kit", [link.get("href") for link in Links(home).links])
        skills_html = home.split('<section id="skills"', 1)[1].split("</section>", 1)[0]
        skills_text = VisibleText(skills_html).text
        self.assertEqual(skills_html.count("<dt "), 7)
        self.assertEqual(skills_text.count("Python"), 1)
        self.assertEqual(skills_text.count("PyTorch"), 1)
        self.assertNotIn("Computer Vision & Experiments", skills_text)
        self.assertIn("ML, Vision & Model Serving", skills_text)
        self.assertIn("Cloud, Infrastructure & Delivery", skills_text)
        self.assertIn("Coolify", skills_text)
        self.assertIn("Cloudflare Tunnel", skills_text)

        experience = home.split('<section id="experience"', 1)[1].split("</section>", 1)[0]
        self.assertEqual(experience.count("<h3 "), 3)
        self.assertEqual(VisibleText(experience).text.count("FPT Software"), 1)
        self.assertIn("Sep 2024 — Present", VisibleText(experience).text)
        self.assertNotIn("IVS", VisibleText(experience).text)
        self.assertNotIn("FSA", VisibleText(experience).text)
        self.assertNotIn("Nova4Test", VisibleText(experience).text)
        self.assertIn("AI engineering work completed Feb–Sep 2026, before the formal Dec 2026 appointment.", VisibleText(experience).text)
        self.assertFalse(any("/projects/" in link.get("href", "") for link in Links(experience).links))
        home_links = Links(home).links
        for slug in ("iqp", "ata", "banking-automation"):
            self.assertTrue((ROOT / "dist" / "projects" / slug / "index.html").is_file())
            if slug != "banking-automation":
                self.assertTrue(any(link.get("href") == f"/projects/{slug}/" for link in home_links))

        recognition = home.split('<section id="honors"', 1)[1].split("</section>", 1)[0]
        self.assertEqual(recognition.count("<img "), 1)
        self.assertEqual(recognition.count("<h3 "), 3)
        self.assertIn("IVS Hackathon 2026", VisibleText(recognition).text)
        self.assertIn("IVS Solution Day 2.0 2026", VisibleText(recognition).text)
        photo_links = Links(recognition).links
        for photo in ("ivs-solution-day-2026-gold", "ivs-hackathon-2nd", "presenting", "second-prize-award-wide"):
            self.assertTrue(any(photo in link.get("href", "") for link in photo_links))

    def test_unified_cv_artifacts_and_static_links(self):
        roles, documents = load_variants()
        output = ROOT / "dist" / "cv"
        links = Links((output / "index.html").read_text()).links
        for key, role in roles.items():
            validate_artifacts(output, role, documents[key])
            html = (output / f'{role["filename"]}.html').read_text()
            title = documents[key]["settings"]["pdf_title"]
            self.assertIn(f"<title>{escape(title)}</title>", html)
            self.assertEqual(html.count("<h1>"), 1)
            self.assertIn(f"<h1>{escape(title)}</h1>", html)
            self.assertIn("<h2>Experience</h2>", html)
            self.assertIn("<h3><strong>FPT Software</strong>", html)
            revision = sha256((output / f'{role["filename"]}.pdf').read_bytes()).hexdigest()[:12]
            manifest = json.loads((output / "resumes.json").read_text())
            self.assertEqual(manifest[0]["revision"], revision)
            path = f'/cv/{role["filename"]}.pdf?v={revision}'
            actions = [link for link in links if link.get("href") == path]
            for artifact in (f'/cv/{role["filename"]}.html', f'/cv/{role["filename"]}.md',
                             f'/{role["filename"]}.yaml'):
                self.assertTrue(any(link.get("href") == f"{artifact}?v={revision}" for link in links))
            self.assertEqual(len(actions), 2)
            self.assertEqual(sum("download" in link for link in actions), 1)
            self.assertTrue(any(link.get("target") == "_blank" for link in actions))
            self.assertTrue(all(role["name"] in link["aria-label"] for link in actions))
            self.assertTrue(any(link["aria-label"].startswith("Preview PDF") for link in actions))
            self.assertTrue(any(link["aria-label"].startswith("Download PDF") for link in actions))
        expected = {f"{CV_FILENAME}{suffix}" for suffix in
                    (".pdf", ".html", ".md", ".typ", ".yaml", "_1.png", "_2.png")}
        for folder in (ROOT / "public" / "cv", output):
            self.assertEqual({path.name for path in folder.glob("Tran_Quoc_Truong_*")
                              if path.is_file()}, expected)
        self.assertEqual((ROOT / "dist" / f"{CV_FILENAME}.yaml").read_bytes(),
                         (output / f"{CV_FILENAME}.yaml").read_bytes())
        home_links = Links((ROOT / "dist" / "index.html").read_text()).links
        self.assertFalse(any(link.get("href", "").endswith(".pdf") for link in home_links))
        self.assertGreaterEqual(sum(link.get("href") == "/cv/" for link in home_links), 2)

    def test_portfolio_routes_and_metadata(self):
        dist = ROOT / "dist"
        cv = unescape((dist / "cv/index.html").read_text())
        listing = (dist / "projects/index.html").read_text()
        for slug in ("ata", "vehicle-detection"):
            self.assertIn(f'/projects/{slug}/', cv)
            self.assertIn(f'/projects/{slug}/', listing)
            self.assertTrue((dist / "projects" / slug / "index.html").is_file())
        self.assertIn("Professional working proficiency", cv)
        self.assertIn("https://github.com/truong51972/coding-kit", [link.get("href") for link in Links(cv).links])
        home = (dist / "index.html").read_text()
        self.assertIn('summary_large_image', home)
        self.assertIn('application/ld+json', home)
        self.assertIn('images/social-card.png', home)
        self.assertIn('property="og:image:type" content="image/png"', home)
        self.assertIn('https://portfolio.truong51972.id.vn/images/social-card.png', home)
        self.assertLess((dist / "images/social-card.png").stat().st_size, 200_000)
        self.assertIn('Sitemap:', (dist / "robots.txt").read_text())
        sitemap = (dist / "sitemap.xml").read_text()
        self.assertIn('/projects/vehicle-detection/', sitemap)
        self.assertNotIn('/404', sitemap)
        self.assertIn("Tech stack", (dist / "projects/omni-agent/index.html").read_text())
        self.assertNotIn("knowledge-builder.webp", home)
        self.assertTrue(list((dist / "_astro").glob("ivs-solution-day-2026-gold*.webp")))
        self.assertTrue(list((dist / "_astro").glob("ivs-hackathon-2nd*.webp")))
        self.assertTrue(list((dist / "_astro").glob("presenting*.webp")))

    def test_missing_artifact_fails(self):
        roles, documents = load_variants()
        with tempfile.TemporaryDirectory() as temporary:
            with self.assertRaisesRegex(ValueError, "Missing or empty artifact"):
                validate_artifacts(Path(temporary), roles[DEFAULT], documents[DEFAULT])


if __name__ == "__main__":
    unittest.main()
