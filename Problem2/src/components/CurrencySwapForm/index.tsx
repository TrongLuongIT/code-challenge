import React from 'react';
import { motion } from 'framer-motion';
import { Loader2, AlertCircle } from 'lucide-react';
import { useCurrencySwap } from '@/src/hooks/useCurrencySwap';
import CurrencySkeleton from './CurrencySkeleton';
import CurrencyInput from './CurrencyInput';

const CurrencySwapForm: React.FC = () => {
  const {
    fromAmount,
    toAmount,
    fromCurrency,
    toCurrency,
    currencies,
    isInitialLoading,
    isDifferentCurrency,
    rate,
    isPending,
    handleFromAmountChange,
    handleToAmountChange,
    handleFromCurrencyChange,
    handleToCurrencyChange,
    formAction,
  } = useCurrencySwap();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#202124] p-4 font-sans text-white">
      <div className="w-full max-w-146 text-left">
        {/* Header Section */}
        <div className="mb-4">
          {isInitialLoading ? (
            <span className="animate-pulse text-[#3c4043]">Loading...</span>
          ) : (
            <p className="mb-1 text-base text-[#9aa0a6]">
              1 {fromCurrency?.name || '...'} = {rate} {toCurrency?.name}
            </p>
          )}
        </div>

        {/* Form Section */}
        <form action={formAction} className="mt-8 space-y-4">
          {isInitialLoading ? (
            <CurrencySkeleton />
          ) : (
            <CurrencyInput
              amount={fromAmount}
              currency={fromCurrency}
              handleAmountChange={handleFromAmountChange}
              handleCurrencyChange={handleFromCurrencyChange}
              currencies={currencies}
            />
          )}

          {isInitialLoading ? (
            <CurrencySkeleton />
          ) : (
            <CurrencyInput
              amount={toAmount}
              currency={toCurrency}
              handleAmountChange={handleToAmountChange}
              handleCurrencyChange={handleToCurrencyChange}
              currencies={currencies}
              prefixName="to"
            />
          )}

          {!isDifferentCurrency && !isInitialLoading && !isPending && (
            <div className="flex items-center gap-2 text-sm text-amber-400">
              <AlertCircle className="h-4 w-4" />
              <span>Please select two different currencies.</span>
            </div>
          )}

          <motion.button
            type="submit"
            whileTap={{ scale: isDifferentCurrency ? 0.96 : 1 }}
            disabled={!isDifferentCurrency}
            className={`relative mt-4 w-full overflow-hidden rounded-xl py-4 text-lg font-bold transition-all duration-200
              ${
                isDifferentCurrency && !isPending
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg hover:from-blue-600 hover:to-indigo-700 active:shadow-inner'
                  : 'cursor-not-allowed bg-gray-600 opacity-50 shadow-none'
              }
            `}
          >
            <div className="flex items-center justify-center gap-2">
              {isInitialLoading || isPending ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>{isInitialLoading ? 'Loading...' : 'Swapping...'}</span>
                </>
              ) : (
                <span>Confirm Swap</span>
              )}
            </div>
          </motion.button>
        </form>
      </div>
    </div>
  );
};

export default CurrencySwapForm;
