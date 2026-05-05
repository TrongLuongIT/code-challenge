import type { CurrencyInterface } from '@/src/types/models';

const parseVietnameseNumber = (str: string): number => {
  if (!str) return 0;
  const clean = str.replace(/\./g, '').replace(',', '.');
  return parseFloat(clean) || 0;
};

export const calculateExchange = (
  amountStr: string,
  source: CurrencyInterface | null,
  target: CurrencyInterface | null,
): string => {
  if (!amountStr || !source || !target) return '';
  const amount = parseVietnameseNumber(amountStr);
  if (amount === 0) return '0';
  const converted = (amount / source.price) * target.price;
  return converted.toLocaleString('vi-VN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 6,
  });
};

export const validateNumericInput = (value: string): string | null => {
  if (value === '') return '';
  const isValid = /^[0-9.,]+$/.test(value);
  return isValid ? value : null;
};

export const debounce = <T extends (...args: unknown[]) => unknown>(func: T, delay: number) => {
  let timeoutId: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
};
