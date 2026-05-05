import type { RawCurrency } from '@/src/types/raw-api';
import type { CurrencyInterface } from '@/src/types/models';
import { CURRENCY_IMAGE_LINK } from '@/src/utils/constants/config';

export const currenciesFormat = (data: RawCurrency[]): CurrencyInterface[] => {
  if (!data || data.length === 0) return [];

  const codes: Record<string, boolean> = {};

  return data.flatMap((item) => {
    if (!item.price || item.price <= 0 || codes[item.currency]) return [];
    codes[item.currency] = true;
    return {
      code: item.currency,
      name: item.currency,
      price: item.price,
      img: `${CURRENCY_IMAGE_LINK}${item.currency}.svg`,
    };
  });
};
