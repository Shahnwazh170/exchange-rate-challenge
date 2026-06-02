import { useState } from "react";
import { useConverter } from "../hooks/useConverter";
import { SUPPORTED_BASES } from "../types";

/**
 * TODO (candidate): Implement this component.
 *
 * It should render:
 *  - An amount input (number)
 *  - A "from" currency selector
 *  - A "to" currency selector
 *  - A button or auto-trigger to perform conversion
 *  - The converted result (or loading/error state)
 *
 * Use the useConverter hook — don't call the API directly from here.
 */
export function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");

  const { state, convert, reset } = useConverter();

  const handleConvert = () => {
    convert(from, to, amount);
  };
  const handleFromChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFrom(e.target.value);
    reset();
  };

  const handleToChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTo(e.target.value);
    reset();
  };

  return (
    <div>
      <div className="converter-inputs">
        <div>
          <label>Amount</label>

          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
        </div>

        <div>
          <label>From</label>

          <select value={from} onChange={handleFromChange}>
            {SUPPORTED_BASES.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>To</label>

          <select value={to} onChange={handleToChange}>
            {SUPPORTED_BASES.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>
        </div>

        <button onClick={handleConvert}>Convert</button>
      </div>

      {state.status === "loading" && <p>Converting...</p>}

      {state.status === "error" && <p>{state.message}</p>}

      {state.status === "success" && (
        <div className="converter-result">
          <p>
            {amount} {state.data.from}
            {" = "}
            {(amount * state.data.rate).toFixed(2)} {state.data.to}
          </p>
          <p>Rate: {state.data.rate}</p>
        </div>
      )}
    </div>
  );
}
