# EnrollQueue API

EnrollQueue lets students join the enrolment queue and see which subjects still have open slots. This repository holds its back end for ITS120P Machine Problem 2: the subject data, the rules the API follows, tests for those rules, and a GitHub Actions pipeline that runs the tests on every push.

## The data

`api.js` holds three subjects. `ITS121P` has no slots on purpose, so the API has a subject it must refuse.

| Code | Title | Slots |
|---|---|---|
| `ITS120P` | Application Development | 3 |
| `ITS121P` | Information Assurance | 0 |
| `CS101` | Computer Programming 1 | 12 |

## The three rules

Each rule has one test in `test/api.test.js`.

| # | When | The API sends back |
|---|---|---|
| 1 | Someone asks for a subject that exists. | The subject, with 200. |
| 2 | Someone asks for a subject code that does not exist. | An error, with 404. |
| 3 | Someone reserves a slot in a subject that has none left. | An error, with 409 Conflict. |

## Files

| File | What it is for |
|---|---|
| `package.json` | Defines `npm test`, which runs `node --test`. The project has no dependencies. |
| `api.js` | The subject data and the functions `listSubjects`, `findSubject` and `reserveSlot`. |
| `test/api.test.js` | Three tests, one for each rule. |
| `.github/workflows/ci.yml` | The pipeline. GitHub runs it on every push and pull request. |
| `screenshots/` | The three Part C screenshots shown below. |

## Run the tests

You need Node.js 22. There is nothing to install.

```bash
npm test
```

The last lines of the output show `# tests 3`, `# pass 3` and `# fail 0`.

## The pipeline

On every push and pull request, GitHub Actions runs the `test` job in `.github/workflows/ci.yml` on a fresh Ubuntu machine:

1. **Get the code** with `actions/checkout@v5`.
2. **Set up Node** 22 with `actions/setup-node@v5`.
3. **Run the tests** with `npm test`.

A failing test turns the run red. The [Actions tab](https://github.com/Kaizweeen/enrollqueue-api/actions) lists every run.

## Part C: green, red, green

The first three files (`4f1ff15`, `94327a5` and `534c565`) went in before the workflow existed, so they have no run.

| Run | Commit | What changed | Result |
|---|---|---|---|
| [#1](https://github.com/Kaizweeen/enrollqueue-api/actions/runs/48477310204) | `543d1e1` | Added `.github/workflows/ci.yml` | Green, 2 of 2 tests pass |
| [#2](https://github.com/Kaizweeen/enrollqueue-api/actions/runs/48477591203) | `3a657dc` | The first test now expects `'Something else'` | Red, test 1 fails |
| [#3](https://github.com/Kaizweeen/enrollqueue-api/actions/runs/48477751806) | `8f4e9cb` | The first test is back to `'Application Development'` | Green, 2 of 2 tests pass |
| [#4](https://github.com/Kaizweeen/enrollqueue-api/actions/runs/48477913025) | `b75e96a` | Added the third test: a full subject returns 409 | Green, 3 of 3 tests pass |

Run #2 failed with these lines in its log:

```
not ok 1 - findSubject returns the subject when the code exists
Expected values to be strictly equal:
+ actual - expected
+ 'Application Development'
- 'Something else'
```

### Run #1: green

![Run #1 of the CI workflow, green](screenshots/screenshot-1-green.png)

### Run #2: red

![Run #2 of the CI workflow, red](screenshots/screenshot-2-red.png)

### Run #3: green again

![Run #3 of the CI workflow, green again](screenshots/screenshot-3-green-again.png)

## How this repository was made

Claude, an AI assistant, made every commit here from the owner's account, at the team's direction. Section E4 of the team's answer sheet records what the team asked it to do.
