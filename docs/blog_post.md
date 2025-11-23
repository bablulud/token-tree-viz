# Demystifying LLM Tokens: A Visual Guide

Large Language Models (LLMs) like GPT-4 don't read or write text the way humans do. Instead of processing whole words or sentences, they break text down into smaller units called **tokens**. Understanding tokens is key to understanding how these models "think" and generate responses.

## What is a Token?

A token can be a word, part of a word, or even a single character. For example:
- "apple" might be one token.
- "friendship" might be one token.
- "ing" (a common suffix) is often a token.
- " " (a space) is usually part of the following token.

Models have a fixed vocabulary of tokens (often around 32,000 to 100,000 unique tokens). When you type a prompt, it gets chopped up into these tokens before the model sees it.

## The Prediction Game

LLMs are essentially "next-token prediction machines." Given a sequence of tokens (your prompt), they calculate the probability of every possible token in their vocabulary being the *next* one in the sequence.

For example, if the prompt is "The cat sat on the", the model might assign high probabilities to:
- "mat" (15%)
- "floor" (10%)
- "couch" (8%)

And very low probabilities to words like "blue" or "sky".

## Sampling: Why Models Aren't Always Deterministic

If models just picked the highest probability token every time, they would be boring and repetitive. Instead, they use a process called **sampling**.

They pick the next token randomly, but weighted by those probabilities. This means "mat" is likely to be chosen, but "couch" is also possible. This randomness (controlled by a parameter called `temperature`) allows LLMs to be creative and varied.

## Visualizing the "Token Tree"

Our **Token Tree Visualization Tool** helps you see this process in action. 

[**Launch the Token Tree Visualization**](/project/ttv)

### How It Works

1. **Enter a Prompt:** Start with a simple sentence like "Once upon a time".
2. **Generate:** The tool runs the model multiple times (e.g., 50 times) on the same prompt.
3. **The Tree:** 
   - Each branch represents a path the model took.
   - The thickness or color of a node indicates how often that path was followed.
   - You can see where the model's choices diverged. Maybe 40 times it said "there was a king", but 10 times it said "there was a princess".

### What to Look For

- **High Confidence:** If the tree is a straight line, the model is very sure of what comes next (or there's only one logical continuation).
- **Branching:** If the tree splits early and often, the prompt is open-ended, and the model is exploring many creative directions.
- **Logprobs:** Turn on "Show Log Prob" to see the raw confidence scores (logarithmic probabilities) for each choice. Lower (more negative) numbers mean the model was less surprised by that token.

### Why This Matters

Understanding this branching logic helps you write better prompts. If you want a specific outcome, you need to constrain the model's probable paths. If you want creativity, you can see how open the model interprets your request.

Explore the tool and start building your intuition for how LLMs really work!

