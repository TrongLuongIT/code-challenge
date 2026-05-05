export interface CurrencyInterface {
  code: string;
  name: string;
  price: number;
  img: string;
}

export interface ToastUIProps {
  id: string | number;
  message?: string;
}

export type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export interface CurrencySwapData {
  fromAmount: string;
  toAmount: string;
  fromCurency: string;
  toCurrency: string;
}

export interface CurrencySwapState {
  status: FormStatus;
  message: string;
  errors?: {
    [K in keyof CurrencySwapData]?: string[];
  };
}
