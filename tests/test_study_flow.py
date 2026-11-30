"""Acceptance checks against `python build.py site --out _site`."""
from pathlib import Path
import re
import unittest

SITE = Path('_site')
COURSE = '/monte-carlo/'


def html(path):
    return (SITE / path.lstrip('/') / 'index.html').read_text()


class StudyFlow(unittest.TestCase):
    def test_video_uses_current_cards(self):
        page = html(COURSE + 'random-variables/video/')
        self.assertNotIn('/kr2-practice/#тир-1-билеты', page)
        self.assertIn('/ticket-cards/#q-1-1', page)
        self.assertLess(page.index('id="v"'), page.index('id="self-check"'))
        self.assertIn('class="tk-q"', page)
        self.assertIn('<details class="tk-sec">', page)
        self.assertNotIn('data-ticket="1.2"', page)

    def test_duplicate_ticket_reuses_card(self):
        page = html(COURSE + 'sir-epidemics/video/')
        self.assertIn('data-ticket="16.1"', page)
        self.assertIn('/ticket-cards/#q-5-1', page)

    def test_numbers_are_display_only(self):
        page = html(COURSE + 'random-variables/video/')
        self.assertIn('href="#lesson-1" data-i="0"><span class="num">01</span>', page)
        self.assertIn('>01 · ', page)
        self.assertIn('"n": 1,', page)

    def test_next_preserves_format_when_available(self):
        for fmt in ('video/', 'notes/'):
            page = html(COURSE + 'random-variables/' + fmt)
            self.assertIn(f'rel="next" href="{COURSE}distributions/{fmt}"', page)

    def test_next_falls_back_and_stops(self):
        page = html(COURSE + 'markov-chain-theory/video/')
        self.assertIn(f'rel="next" href="{COURSE}markov-chain-convergence/notes/"', page)
        self.assertNotIn('rel="next"', html(COURSE + 'bayesian-phylogenetics/notes/'))

    def test_next_targets_exist(self):
        links = []
        for page in (SITE / COURSE.strip('/')).rglob('index.html'):
            links.extend(re.findall(r'rel="next" href="(/monte-carlo/[^"?]+)"', page.read_text()))
        self.assertGreaterEqual(len(links), 32)
        for link in links:
            self.assertTrue((SITE / link.lstrip('/') / 'index.html').exists(), link)
