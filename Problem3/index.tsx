//import libraries
import React, { useMemo } from "react";
import { BoxProps } from "@mui/material";
//.....

//FIX #1: Add enum for Blockchain, instead of using strings, If the blockchain name changes in the future, only this one place will be updated, no need to update other places
enum Blockchain {
  Osmosis = "Osmosis",
  Ethereum = "Ethereum",
  Arbitrum = "Arbitrum",
  Zilliqa = "Zilliqa",
  Neo = "Neo",
}

//FIX #2: Add missing `blockchain` field to the interface
//Original: `blockchain` was used in logic but not defined in WalletBalance.
//This creates a mismatch between TypeScript types and runtime usage.
interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: Blockchain;
}

//FIX #3: Use inheritance to avoid duplication (DRY principle)
// Original: FormattedWalletBalance re-declared shared fields.
// Extending WalletBalance ensures consistency and maintainability.
interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
}

interface Props extends BoxProps {}

//FIX #4: Move priority map outside the component
// Original: priority logic inside component → recreated on every render.
// Moving it outside:
// - avoids unnecessary re-creation
// - improves readability and maintainability
const PRIORITY_MAP: Record<Blockchain, number> = {
  [Blockchain.Osmosis]: 100,
  [Blockchain.Ethereum]: 50,
  [Blockchain.Arbitrum]: 30,
  [Blockchain.Zilliqa]: 20,
  [Blockchain.Neo]: 20,
};

const UNKNOWN_PRIORITY = -99;
const DECIMAL_PLACES = 2;

//FIX #5: Provide safe fallback using nullish coalescing operator
//Provides a cleaner and more maintainable lookup compared to switch-case
const getPriority = (blockchain: Blockchain): number => {
  return PRIORITY_MAP[blockchain] ?? UNKNOWN_PRIORITY;
};

const WalletPage = (props: Props) => {
  //FIX #6: Remove unused 'children' prop
  // Original: `children` was destructured but never rendered.
  const { ...rest } = props;
  const balances = useWalletBalances();
  const prices = usePrices();

  //FIX #7: remove 'prices' from the dependencies array
  //Original: 'prices' was not used in the useMemo callback, it is unnecessary recalculations whenever prices changed

  //FIX #8: balancePriority and lhsPriority change to priority variable
  //Original: balancePriority declare but never used, lhsPriority was used but not defined

  //FIX #9: Avoid double iteration by combining filter, sort, and map into a single memoized computation.
  //The original code performed multiple passes over the same data (formattedBalances and rows),
  //which is unnecessary and increases computational cost.

  //FIX #10: collect condition into one line at filter function, handle the equality case in the sort function by returning 0, and move the amount formatting into a DECIMAL_PLACES constant.
  //Original: The sort function does not handle the equality case (returning 0).
  const formattedBalances = useMemo<FormattedWalletBalance[]>(() => {
    return balances
      .filter((balance: WalletBalance) => {
        const priority = getPriority(balance.blockchain);
        return priority > UNKNOWN_PRIORITY && balance.amount > 0;
      })
      .sort(
        (lhs: WalletBalance, rhs: WalletBalance) =>
          getPriority(rhs.blockchain) - getPriority(lhs.blockchain),
      )
      .map((balance: WalletBalance) => ({
        ...balance,
        formatted: balance.amount.toFixed(DECIMAL_PLACES),
      }));
  }, [balances]);

  //FIX #11: Use useMemo to avoid re-computing filter, sort, and formatting on every render

  //FIX #12: Use the correct function to render the rows
  //Original: 'rows' map from sortedBalances while typing the element as FormattedWalletBalance.
  //Now we have a single source of truth for rendering rows

  //FIX #13: Handle balance with 0 amount case

  //FIX #14: Remove the `classes` reference since it is undefined.
  //This would cause a runtime error when rendering the component.

  //FIX #15: Use a stable unique key instead of index to avoid incorrect re-renders when the list changes
  //Original: Using index as a key can cause issues when the list is sorted, filtered, or modified.
  const rows = useMemo(() => {
    return formattedBalances.map((balance: FormattedWalletBalance) => {
      const usdValue = (prices[balance.currency] ?? 0) * balance.amount;

      return (
        <WalletRow
          key={`${balance.blockchain}-${balance.currency}`}
          amount={balance.amount}
          usdValue={usdValue}
          formattedAmount={balance.formatted}
        />
      );
    });
  }, [formattedBalances, prices]);

  return <div {...rest}>{rows}</div>;
};

export default WalletPage;
