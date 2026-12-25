---
title: Boulder Climber
order: 0
featured: true
demo: boulder-climber
meta: Dec 2026 · Personal project
summary: A small climber that learned to climb generated boulders with reinforcement learning. The demo here is the trained model running live in your browser, choosing every move itself.
highlights:
  - Trained a MaskablePPO policy that tops out 74.5% of held-out boulders, against 62.0% for a greedy baseline (1,000 climbs each).
  - Built the climbing simulator twice, in Python for training and TypeScript for the browser, kept identical by a shared spec and a parity test.
  - Gave the climber a fixed-length body with two-bone IK, energy, fatigue and dynos, so only realistic moves are possible.
  - Runs the trained network in plain JavaScript (no ML runtime) and hosts the model on Hugging Face.
stack: [Python, PyTorch, Stable-Baselines3, TypeScript, Three.js]
links:
  - { label: GitHub, href: "https://github.com/dominicvicente31/climbingvisualiser", primary: true }
  - { label: Model on Hugging Face, href: "https://huggingface.co/domvicente31/boulder-climber" }
---
