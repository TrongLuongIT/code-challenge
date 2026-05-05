import type { CurrencySwapState } from '@/src/types/models';

export async function sendCurrencySwapForm(
  _prevState: CurrencySwapState,
  formData: FormData,
): Promise<CurrencySwapState> {
  // xử lý data form
  const toAmount = formData.get('to-amount') as string;
  const fromAmount = formData.get('from-amount') as string;
  const fromCurrency = formData.get('from-currency') as string;
  const toCurrency = formData.get('to-currency') as string;

  // validate data form
  if (!toAmount || !fromAmount || !fromCurrency || !toCurrency) {
    return {
      status: 'error',
      message: 'Please fill in all information.',
      errors: {},
    };
  }

  try {
    // debug timeout api
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return {
      status: 'success',
      message: 'Swap successful!',
      errors: {},
    };
  } catch (error) {
    const errorMessage = error.response?.data?.message || 'An error occurred, please try again.';

    return {
      status: 'error',
      message: errorMessage,
      errors: {},
    };
  }
}
