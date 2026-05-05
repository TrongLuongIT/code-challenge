import apiClient from './api-client';
import { currenciesFormat } from '@/src/utils/api/data-format';
import type { CurrencyInterface } from '@/src/types/models';
import type { RawCurrency } from '@/src/types/raw-api';
import { getCurrencyLink } from './api-link';
import { MOCK_CURRENCIES } from '@/src/utils/api/mock-data';

export const getCurrenciesList = async (): Promise<CurrencyInterface[]> => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const response = await apiClient.get(getCurrencyLink);
    const payload = response?.data ?? response;
    if (Array.isArray(payload) && payload.length > 0) {
      return currenciesFormat(payload as RawCurrency[]);
    }
    // fallback to mock data
    return currenciesFormat(MOCK_CURRENCIES);
  } catch (error) {
    console.error('Error fetching currencies:', error);
    return currenciesFormat(MOCK_CURRENCIES);
  }
};
