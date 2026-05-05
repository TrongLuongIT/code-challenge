# c99 — Interview Solutions

Three algorithmic and frontend challenges solved in JavaScript / TypeScript + React.

---

## Problem 01 — Sum to N (Three Implementations)

**Location:** `Problem1/`

**Challenge:** Provide 3 unique implementations of a function `sum_to_n(n)` that returns the summation of all integers from 1 to `n`.

| Approach     | Description                                             | Time Complexity |
| ------------ | ------------------------------------------------------- | --------------- |
| Mathematical | Applies the arithmetic series formula `n * (n + 1) / 2` | O(1)            |
| Iterative    | Accumulates the total in a `for` loop                   | O(n)            |
| Recursive    | Calls itself with `n - 1` until base case               | O(n)            |

**Example:** `sum_to_n(5) === 15`

---

## Problem 02 — Currency Swap Form

**Location:** `Problem2/`

**Stack:** React + TypeScript + Vite + Ant Design

**Challenge:** Build an interactive currency swap form that allows users to swap assets from one token to another using live market prices.

**Key features:**

- Live token prices fetched from `https://interview.switcheo.com/prices.json`
- Real-time exchange rate calculation between any two supported tokens
- Token selector with icons sourced from the Switcheo token icons repository
- Input validation with user-facing error messages
- Responsive, visually polished UI

**Run locally:**

```bash
cd Problem2
npm install
npm run dev
```

---

## Problem 03 — WalletPage Code Review & Refactor

**Location:** `Problem3/`

**Challenge:** Identify all computational inefficiencies and anti-patterns in a given `WalletPage` React component (TypeScript), then provide a fully refactored version.

**13 issues identified**:

**Deliverables:**

- `index.tsx` — fully refactored component applying all fixes
