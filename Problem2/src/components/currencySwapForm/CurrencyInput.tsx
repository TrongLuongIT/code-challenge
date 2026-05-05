import type { CurrencyInterface } from '@/src/types/models';

interface CurrencyInputProps {
  amount: string;
  currency: CurrencyInterface | null;
  handleAmountChange: (value: string) => void;
  handleCurrencyChange: (value: string) => void;
  currencies: CurrencyInterface[];
  prefixName?: 'from' | 'to';
}

export default function CurrencyInput({
  amount,
  currency,
  handleAmountChange,
  handleCurrencyChange,
  currencies,
  prefixName = 'from',
}: CurrencyInputProps) {
  return (
    <div className="flex h-16 items-center overflow-hidden rounded-lg border border-[#3c4043] transition-colors focus-within:border-white">
      <input
        type="text"
        name={`${prefixName}-amount`}
        value={amount}
        onChange={(e) => handleAmountChange(e.target.value)}
        className="flex-1 border-r border-[#3c4043] bg-transparent px-4 text-[22px] outline-none"
        inputMode="decimal"
      />
      <div className="relative min-w-40">
        <div className="flex w-full appearance-none bg-transparent py-2 pl-4 pr-4 text-[18px] text-[#e8eaed] outline-none">
          <img className="top-1/2 w-8" src={currency?.img} />
          <select
            name={`${prefixName}-currency`}
            value={currency?.code || ''}
            onChange={(e) => handleCurrencyChange(e.target.value)}
            className="cursor-pointer pl-2"
          >
            {currencies.map((c) => (
              <option key={c.code} value={c.code} className="bg-[#202124] text-white">
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
