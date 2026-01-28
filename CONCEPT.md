
# Cover-Up — Game Specification (V1)

## 1. Overview

**Cover-Up** is a daily, mobile-first word puzzle game consisting of **three puzzles per day**, increasing in difficulty.  
The game focuses on **pattern recognition and deduction**, not spelling mastery or speed.

**Target audience**
- Kids (≈10+) can play unaided
- Adults feel gently challenged
- Designed for short, calm daily play (3–7 minutes)

**Out of scope**
- No accounts
- No timers
- No failure states

---

## 2. Daily Structure

Each day contains **exactly three puzzles**:

| Puzzle | Word Length | Hidden Letters |
|------|------------|----------------|
| 1 | 5 letters | 2 hidden |
| 2 | 6 letters | 2 hidden |
| 3 | 7 letters | 3 hidden |

- All puzzles reset once per calendar day (UTC)

---

## 3. Core Gameplay Mechanic (Per Puzzle)

### Initial State
- A row of letter slots equal to the word length
- **Visible letters are scrambled**
- **Hidden letters are blank placeholders**
- Correct word order is not shown

Example (6-letter puzzle):

```
T  R  A  E  _  _
```

---

### Mandatory Reveal Rule
- Player **must reveal at least one hidden letter** before guessing
- Guess submission is disabled until this rule is satisfied

This rule is enforced at both UI and logic levels.

---

## 4. Player Actions

### 4.1 Reveal Letter
- Player taps a blank slot
- Correct letter is revealed in that position
- Counts as using a hint
- Uses a short flip or fade animation

---

### 4.2 Use Hint (Optional)

Each puzzle allows **up to 2 hints total**.

#### Hint A: Position Reveal
- Player selects a blank position
- Letter for that position is revealed

#### Hint B: Hidden Letter Reveal
- Reveals one of the remaining hidden letters
- Letter is shown but **not placed**
- Player must infer its position

Rules:
- Only unrevealed hidden letters may be selected
- No duplicate reveals

---

### 4.3 Guess Word
- Player enters a **full-word guess**
- No per-letter validation
- No colour or partial feedback
- Guess result:
  - Correct → puzzle solved
  - Incorrect → player may try again

Dictionary validation is optional in V1 and not required.

---

### 4.4 Give Up
- Player may reveal the full word at any time
- Puzzle is marked solved with maximum hints used
- No penalty messaging

---

## 5. Scoring System

### Per Puzzle Medal

| Hints Used | Result |
|-----------|--------|
| 0 | Gold |
| 1 | Silver |
| 2 | Bronze |

Notes:
- Mandatory first reveal **does count** as a hint
- Give Up results in Bronze

---

### Daily Summary (Shareable)

Example:

```
Cover-Up #41
5🟩 6🟩 7🟨
```

- Generated from puzzle state
- No spoilers included

---

## 6. Puzzle Data Model

### One JSON file per day

```json
{
  "date": "2026-02-01",
  "puzzles": [
	{
	  "length": 5,
	  "answer": "CATCH",
	  "visibleLetters": ["C", "A", "T"],
	  "hiddenCount": 2
	},
	{
	  "length": 6,
	  "answer": "PLANTS",
	  "visibleLetters": ["P", "L", "A", "N"],
	  "hiddenCount": 2
	},
	{
	  "length": 7,
	  "answer": "STARTED",
	  "visibleLetters": ["T", "R", "A", "S"],
	  "hiddenCount": 3
	}
  ]
}
```

Rules:
- Visible letters must be from the answer
- Hidden letters chosen to maximise ambiguity
- Letter scrambling handled client-side
- Puzzle generation is curated, not algorithmic

---

## 7. State Management

### Daily Key
- UTC date string: `YYYY-MM-DD`

### Stored Locally

```json
{
  "puzzle1": { "solved": true, "hintsUsed": 0 },
  "puzzle2": { "solved": true, "hintsUsed": 1 },
  "puzzle3": { "solved": false, "hintsUsed": 2 }
}
```

- Stored in `localStorage`
- No accounts or syncing in V1

---

## 8. UI / UX Rules

- One puzzle per screen
- Swipe or tap navigation between puzzles
- Large tap targets
- Guess button disabled until reveal used
- Hints always visible but secondary
- Dark mode default
- No scrolling during play

Tone: calm, tactile, and focused.

---

## 9. Word List Rules

All answers must:
- Be common modern English
- Be readable by a 10-year-old
- Avoid:
  - Proper nouns
  - Homophones
  - Regional spelling variants
  - Obscure plurals

If a word needs explanation, it is invalid.

---

## 10. Explicitly Out of Scope (V1)

- User accounts
- Leaderboards
- Timers
- Ads
- Stats dashboards
- AI-generated puzzles
- Difficulty selection
- Light/dark toggle

---

## 11. Success Criteria

The game is ready when:
- First-time users understand it without instructions
- Children can solve Puzzle 1 unaided
- Adults pause on Puzzle 3
- Daily set completes in under 7 minutes
- Sharing reveals no answers

---

## 12. Implementation Notes

- Treat each puzzle as a small state machine
- Prefer determinism over randomness
- Avoid clever abstractions
- UX polish comes after correctness
