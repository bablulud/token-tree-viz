# LLM Token Tree Visualization: How It Works

This post explains, in plain language, the visualization tool that ships with the repo at `/project/ttv`.

## 1. Tokens, Not Words
Large Language Models (LLMs) slice text into tokens. A token might be a whole word ("apple"), part of a word ("ing"), punctuation, or even whitespace. When you provide a prompt, the model sees only this token stream.

## 2. Prediction as a Tree
Given your prompt, the model assigns a probability to every token in its vocabulary for the *next* position. Sampling from those probabilities many times creates a branching structure—a "token tree"—showing which continuations are common versus rare.

## 3. Reading the Visualization
- **Nodes** are tokens (optionally with IDs/logprobs).
- **Colors** show how often that token path was chosen when sampling multiple runs.
- **Arrows** reveal the flow from one token to the next, matching the reference implementation at [thelackthereof.org](https://thelackthereof.org/token-tree/).
- **Completion nodes** on the right print the full sentence that branch produced, so you can compare endings at a glance.

## 4. Why It Matters
Seeing the tree teaches prompt engineering intuition:
- Straight branches = the model is confident.
- Wide branches = lots of acceptable continuations; tweak the prompt to steer outcomes.
- Turning on log probabilities highlights surprising tokens (very negative logprob) versus expected ones.

## 5. Try It Yourself
1. Run `python app.py -s` and visit `http://localhost:4173/project/ttv/`.
2. Enter any prompt (e.g., *"How many r's are in strawberry?"*).
3. Use the switches for token IDs, log probs, path counts, completions, and top-down layout.

Happy exploring!
