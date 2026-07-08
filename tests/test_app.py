import unittest
from unittest.mock import patch

from app import real_app


class InitialPageRenderTest(unittest.TestCase):
    def test_initial_page_render_does_not_generate_tree(self):
        with patch("app.TokenTreeBuilder") as token_tree_builder:
            token_tree_builder.return_value.run.side_effect = AssertionError(
                "initial page render should not generate a tree"
            )

            response = real_app.test_client().get("/")

        self.assertEqual(response.status_code, 200)
        self.assertIn(b"Generate Tree", response.data)
        self.assertIn(b'id="show_log_prob" name="show_log_prob" type="checkbox" value="true" checked', response.data)
        self.assertNotIn(b"Error generating visualization", response.data)
        token_tree_builder.assert_not_called()


if __name__ == "__main__":
    unittest.main()
