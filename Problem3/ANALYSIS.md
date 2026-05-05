# WalletPage — Code Review: Issues & Fixes

> Fifteen distinct issues are identified below, grouped by severity. Each entry names the problem, shows the fix, and explains why it was necessary.

---

## 🔴 Critical Bugs (Runtime Errors / Wrong Behaviour)

---

### Issue 1 — Missing `blockchain` field in WalletBalance

**Problem**  
`blockchain` was used in logic but not defined in the interface, causing type mismatch and potential runtime bugs.

**Fix**
Added `blockchain` field with proper enum typing.

```ts
interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: Blockchain;
}
```

---

### Issue 2 — Undefined variable usage (`lhsPriority`)

**Problem**  
Used an undeclared variable instead of the computed priority.

**Fix**
Replaced with a valid `priority` variable.

```ts
const priority = getPriority(balance.blockchain);
```

---

### Issue 3 — Incorrect filtering logic

**Problem**  
Balances with zero or negative values were included.

**Fix**
Filter only valid balances.

```ts
return priority > UNKNOWN_PRIORITY && balance.amount > 0;
```

---

### Issue 4 — `classes.row` undefined

**Problem**  
Referenced an undefined styling object causing runtime error.

**Fix**
Removed invalid reference.

---

## 🟠 Type Safety Issues

---

### Issue 5 — `blockchain` typed as string/any

**Problem**  
Loose typing reduces safety and maintainability.

**Fix**
Introduced enum for strict typing.

```ts
enum Blockchain { ... }
```

---

### Issue 6 — Duplicated interface fields

**Problem**  
`FormattedWalletBalance` duplicated fields from `WalletBalance`.

**Fix**
Used inheritance.

```ts
interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
}
```

---

## 🟡 Performance / Re-render Issues

---

### Issue 7 — Priority logic recreated on every render

**Problem**  
Function inside component causes unnecessary re-creation.

**Fix**
Moved to module scope.

---

### Issue 8 — Unnecessary dependency in useMemo

**Problem**  
`prices` caused extra recomputation.

**Fix**
Removed from dependency array.

---

### Issue 9 — Multiple iterations over balances

**Problem**  
Separate filter, sort, map increased cost.

**Fix**
Combined into single useMemo pipeline.

---

### Issue 10 — Sort comparator missing equality case

**Problem**  
Could return undefined leading to unstable sorting.

**Fix**
Return numeric difference.

```ts
getPriority(rhs.blockchain) - getPriority(lhs.blockchain);
```

---

### Issue 11 — Re-computation on every render

**Problem**  
Expensive calculations not memoized.

**Fix**
Wrapped logic in useMemo.

---

## 🔵 Code Quality / Anti-Patterns

---

### Issue 12 — Unused `children` prop

**Problem**  
Destructured but never used.

**Fix**
Removed from props.

---

### Issue 13 — Incorrect data source for rendering

**Problem**  
Rows previously used unformatted data.

**Fix**
Use `formattedBalances` as single source of truth.

---

### Issue 14 — Missing handling for zero balances

**Problem**  
Zero balances could still be processed.

**Fix**
Handled via filtering condition.

---

### Issue 15 — Using index as React key

**Problem**  
Causes incorrect re-rendering when list changes.

**Fix**
Use stable unique key.

```tsx
key={`${balance.blockchain}-${balance.currency}`}
```

---

## Summary Table

| #   | Category     | Issue                           |
| --- | ------------ | ------------------------------- |
| 1   | Bug          | Missing `blockchain` field      |
| 2   | Bug          | Undefined variable usage        |
| 3   | Bug          | Incorrect filter logic          |
| 4   | Bug          | Undefined classes reference     |
| 5   | Type Safety  | Weak typing for blockchain      |
| 6   | Type Safety  | Interface duplication           |
| 7   | Performance  | Function recreated every render |
| 8   | Performance  | Unnecessary dependencies        |
| 9   | Performance  | Multiple iterations             |
| 10  | Performance  | Invalid sort comparator         |
| 11  | Performance  | Missing memoization             |
| 12  | Anti-pattern | Unused props                    |
| 13  | Anti-pattern | Wrong data source               |
| 14  | Anti-pattern | Zero balance handling           |
| 15  | Anti-pattern | Index used as key               |
