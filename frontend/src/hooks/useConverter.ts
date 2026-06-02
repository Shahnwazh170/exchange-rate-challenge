import { useEffect, useState } from "react";
import { convertCurrency } from "../api/ratesApi";
import { ConversionResult, AsyncState } from "../types";


/**
 * TODO (candidate): Implement this custom hook.
 *
 * It should:
 *  - Expose a `convert()` function that the component can call
 *  - Track the AsyncState of the conversion request
 *  - Reset to idle when relevant inputs change (optional, nice-to-have)
 *
 * Bonus: add debouncing so rapid input changes don't fire multiple requests.
 */

interface UseConverterReturn {
  state: AsyncState<ConversionResult>;

  convert: (from: string, to: string, amount: number) => Promise<void>;
  reset: () => void;
}

export function useConverter(): UseConverterReturn {
  const [state, setState] = useState<AsyncState<ConversionResult>>({
    status: "idle",
  });

  const convert = async (from: string, to: string, amount: number) => {
    try {
      setState({ status: "loading" });

      const data = await convertCurrency(from, to, amount);

      setState({
        status: "success",
        data,
      });
    } catch (error) {
      setState({
        status: "error",
        message: (error as Error).message,
      });
    }
  };

  const reset = () => {
  setState({ status: "idle" });
};

  return {
    state,
    convert,
    reset};
}
