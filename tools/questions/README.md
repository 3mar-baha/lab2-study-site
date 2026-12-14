# Question authoring pipeline

Every question on the site (`index.html`) is generated from the data here:

- `data/prog.mjs`: requirements (inputs / outputs / constraints / libraries),
  explanation and specific common mistakes for the 38 program questions, plus the
  typed lines of the console session.
- `data/tests.mjs`: the same for the 36 end-of-topic tests, plus the demo
  program and the model answer.
- `data/sessions.json`: the captured console transcripts (real runs under a pty)
  and the exact stdout of every model solution.
- `capture.mjs` + `pty-run.py`: compiles every model solution with g++ and runs
  it under a pseudo-terminal (WSL python3, echo off) feeding the session lines
  one by one; writes `data/sessions.json`.
- `build-questions.mjs`: rewrites the 74 question cards in `index.html`
  idempotently and refuses to build if any question lacks a requirement group,
  a console, an answer area, a model solution, an explanation or mistakes.

Checks (run from the repository root):

```bash
node tools/lint-questions.mjs   # 74 cards, old format absent, every part present
node tools/verify.mjs           # g++: compiles and compares all model outputs
node tools/verify-msvc.mjs      # MSVC (Visual Studio 2022): same
```
