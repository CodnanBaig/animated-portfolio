"""Offline checks for the generated, application-ready resume.

Requires reportlab and pypdf. Run: python3 scripts/test-resume.py
Checks the general public résumé and preserves the prior application PDF.
"""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import unittest
from urllib.parse import urlparse

from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]


def build():
    subprocess.run([sys.executable, str(ROOT / 'scripts/build-resume.py')],
                   cwd=ROOT.parent, check=True, capture_output=True, text=True)


class ResumeChecks(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = json.loads((ROOT / 'data/resume.json').read_text())
        build()
        cls.pdf = ROOT / 'public/Adnan_Baig_Resume.pdf'
        cls.reader = PdfReader(cls.pdf)
        cls.text = '\n'.join(page.extract_text() or '' for page in cls.reader.pages)

    def test_one_page(self):
        self.assertEqual(len(self.reader.pages), 1)

    def test_text_is_extractable(self):
        for value in ['Adnan Baig', 'Full Stack Developer', 'October 2021',
                      'ReproLab', "Don't Go Broke", 'dev-clean', 'Mart Fighter', 'La Martinière 3D',
                      'Three.js', 'PostgreSQL', 'Playwright', 'Masai School']:
            self.assertIn(value, self.text)

    def test_both_school_projects_are_marked_in_progress(self):
        self.assertEqual(self.text.lower().count('work in progress'), 2)

    def test_selection_and_order(self):
        self.assertEqual([p['name'] for p in self.data['projects']],
                         ["Don't Go Broke", 'ReproLab', 'dev-clean', 'Mart Fighter', 'La Martinière 3D'])
        positions = [self.text.index(p['name']) for p in self.data['projects']]
        self.assertEqual(positions, sorted(positions))

    def test_keeps_employment_and_education(self):
        previous = json.loads((ROOT / 'data/resume.general.json').read_text())
        for key in ['company', 'period']:
            self.assertEqual(self.data['experience'][key], previous['experience'][key])
        self.assertEqual(self.data['education'], previous['education'])

    def test_preserves_original_source_exactly(self):
        data = (ROOT / 'data/resume.general.json').read_bytes()
        sha = hashlib.sha1(f'blob {len(data)}\0'.encode() + data).hexdigest()
        self.assertEqual(sha, '4058dc37747783eaf93eca63419d869045d61e04')

    def test_links_are_rendered(self):
        expected = {i['url'] for i in self.data['links']}
        expected.add('mailto:' + self.data['email'])
        for project in self.data['projects']:
            expected.update(i['url'] for i in project['links'])
        actual = set()
        for page in self.reader.pages:
            for annotation in page.get('/Annots', []):
                action = annotation.get_object().get('/A', {})
                if action.get('/URI'):
                    actual.add(str(action['/URI']))
        self.assertEqual(expected, actual)

    def test_project_destinations(self):
        official = {
            'Mart Fighter': 'https://mart-fighter.vercel.app',
            'La Martinière 3D': 'https://la-martiniere-lucknow.vercel.app',
        }
        for project in self.data['projects']:
            self.assertEqual(len(project['links']), 1)
            link = project['links'][0]['url']
            url = urlparse(link)
            self.assertEqual(url.scheme, 'https')
            if project['name'] in official:
                self.assertEqual(link, official[project['name']])
            else:
                self.assertEqual(url.netloc, 'adnanbaigportfolio.netlify.app')
                self.assertTrue(url.path.startswith('/work/'))

    def test_output_matches_download_and_archive_is_unchanged(self):
        self.assertEqual((ROOT / 'output/pdf/Adnan_Baig_Resume.pdf').read_bytes(),
                         self.pdf.read_bytes())
        self.assertNotIn('downloadFilename', self.data)
        alias = ROOT / 'public/Adnan_Baig_Squoosh_AI_Resume.pdf'
        self.assertEqual(hashlib.sha256(alias.read_bytes()).hexdigest(), '9e3a0a88077ef157ef76b9b831a80d153264f88d93906817313e38fe4df2753e')
        self.assertNotEqual(alias.read_bytes(), self.pdf.read_bytes())

    def test_repeatable_build(self):
        before = self.pdf.read_bytes()
        build()
        self.assertEqual(self.pdf.read_bytes(), before)

if __name__ == '__main__':
    unittest.main(verbosity=2)
