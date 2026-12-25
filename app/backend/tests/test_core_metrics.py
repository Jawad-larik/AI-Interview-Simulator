import unittest
from unittest.mock import patch
from app.services.scoring_service import calculate_weighted_score
from app.services.speech_service import analyze_speech_transcript

class CoreMetricsTests(unittest.TestCase):
    def test_weighted_score(self):
        with patch.multiple("app.services.scoring_service.settings",
                            WEIGHT_CONFIDENCE=0.30, WEIGHT_CLARITY=0.30,
                            WEIGHT_CONTENT=0.40):
            self.assertEqual(calculate_weighted_score(80, 70, 90), 81.0)
            self.assertEqual(calculate_weighted_score(200, 200, 200), 100.0)
            self.assertEqual(calculate_weighted_score(-10, -10, -10), 0.0)

    def test_filler_count(self):
        metrics = analyze_speech_transcript("um um um hello", 60)
        self.assertEqual(metrics["words_count"], 4)
        self.assertEqual(metrics["filler_total"], 3)
        self.assertEqual(metrics["wpm"], 4.0)
        self.assertGreaterEqual(metrics["clarity_score"], 0)
        self.assertLessEqual(metrics["clarity_score"], 100)

    def test_empty_transcript_metrics_are_bounded(self):
        metrics = analyze_speech_transcript("", 0)
        self.assertEqual(metrics["words_count"], 0)
        self.assertEqual(metrics["wpm"], 0.0)
        self.assertEqual(metrics["filler_total"], 0)

if __name__ == "__main__":
    unittest.main()
