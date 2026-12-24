# Condorcet Jury Competence Cliff

**Question:** Why does a jury of 12 flip from 93% accuracy to 7% accuracy when individual competence drops from 65% to 35%?

> Exact binomial majority probability showing Condorcet’s Knife-Edge: large groups amplify truth if p > 0.50 — and amplify error if p < 0.50.

Part of the open-calculation Tier 3 series (`#339`, `Taboo civic, legal & death math`). Parent scaffold: `s4w`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/jury-voting-condorcet-competence-cliff/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Assumes independent jurors; media/deliberation correlation weakens effective group size.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
