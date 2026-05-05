import { useState, useEffect, useActionState, useMemo, useCallback } from 'react';
import { toast } from 'sonner';
import { useQuery } from '@tanstack/react-query';
import { showSuccessToast } from '@/src/utils/toast/toast-helpers';
import { getCurrenciesList } from '@/src/services/currency-service';
import { sendCurrencySwapForm } from '@/src/actions/currencySwapAction';
import { calculateExchange, validateNumericInput, debounce } from '@/src/utils/currency/currency-helper';
import type { CurrencyInterface, CurrencySwapState } from '@/src/types/models';

const initialState: CurrencySwapState = {
  status: 'idle',
  message: '',
};

export const useCurrencySwap = () => {
  // get api by react-query
  const { data: currencies = [], isLoading: isInitialLoading } = useQuery({
    queryKey: ['currencies'],
    queryFn: getCurrenciesList,
    staleTime: 1000 * 60 * 5,
  });

  const [fromAmount, setFromAmount] = useState<string>('1');
  const [toAmount, setToAmount] = useState<string>('');
  const [fromCurrency, setFromCurrency] = useState<CurrencyInterface | null>(null);
  const [toCurrency, setToCurrency] = useState<CurrencyInterface | null>(null);
  const [state, formAction, isPending] = useActionState(sendCurrencySwapForm, initialState);

  useEffect(() => {
    if (currencies.length >= 2) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFromCurrency(currencies[0]);
      setToCurrency(currencies[1]);
      setToAmount(calculateExchange('1', currencies[0], currencies[1]));
    }
  }, [currencies]);

  useEffect(() => {
    if (state.status === 'success') {
      showSuccessToast(state.message || 'Hoán đổi thành công!');
    } else if (state.status === 'error') {
      toast.error(state.message || 'Có lỗi xảy ra, vùi lòng thử lại.');
    }
  }, [state]);

  const syncAmount = useCallback(
    (amountStr: string, direction: 'from' | 'to', from: CurrencyInterface, to: CurrencyInterface) => {
      if (direction === 'from') {
        setToAmount(calculateExchange(amountStr, from, to));
      } else {
        setFromAmount(calculateExchange(amountStr, to, from));
      }
    },
    [],
  );

  const debouncedSync = useMemo(() => debounce(syncAmount, 300), [syncAmount]);

  const handleAmountChange = (amountStr: string, direction: 'from' | 'to') => {
    const validated = validateNumericInput(amountStr);
    if (validated === null) return;

    if (direction === 'from') {
      setFromAmount(validated);
      debouncedSync(validated, 'from', fromCurrency, toCurrency);
    } else {
      setToAmount(validated);
      debouncedSync(validated, 'to', fromCurrency, toCurrency);
    }
  };

  const handleCurrencyChange = (code: string, direction: 'from' | 'to') => {
    const newCurrency = currencies.find((c) => c.code === code) || currencies[0];
    if (direction === 'from') {
      setFromCurrency(newCurrency);
      setToAmount(calculateExchange(fromAmount, newCurrency, toCurrency));
    } else {
      setToCurrency(newCurrency);
      setToAmount(calculateExchange(fromAmount, fromCurrency, newCurrency));
    }
  };

  console.log('isPending', isPending, isInitialLoading);
  const isDifferentCurrency =
    fromCurrency && toCurrency && fromCurrency.code !== toCurrency.code;

  const rate =
    fromCurrency && toCurrency
      ? (toCurrency.price / fromCurrency.price).toLocaleString('vi-VN', {
          minimumFractionDigits: 0,
          maximumFractionDigits: 6,
        })
      : '0';

  return {
    fromAmount,
    toAmount,
    fromCurrency,
    toCurrency,
    currencies,
    isInitialLoading,
    isDifferentCurrency,
    rate,
    isPending,
    handleFromAmountChange: (v: string) => handleAmountChange(v, 'from'),
    handleToAmountChange: (v: string) => handleAmountChange(v, 'to'),
    handleFromCurrencyChange: (c: string) => handleCurrencyChange(c, 'from'),
    handleToCurrencyChange: (c: string) => handleCurrencyChange(c, 'to'),
    formAction,
  };
};
