import { useState, useEffect } from "react";
import { getRates } from "../api/ratesApi";
import { RatesResponse, AsyncState } from "../types";

/**
 * TODO (candidate): Implement this custom hook.
 *
 * It should:
 *  - Accept a `base` currency string as a parameter
 *  - Fetch rates from the API when `base` changes
 *  - Return an AsyncState<RatesResponse> so the component
 *    can handle loading, error, and success cases
 *  - Clean up or cancel any in-flight requests on unmount
 *    (hint: AbortController or an `isMounted` flag)
 *
 * The component that uses this hook should never call getRates() directly.
 */
export function useRates(base: string): AsyncState<RatesResponse> {
  const [state, setState] = useState<AsyncState<RatesResponse>>({
    status: "idle",
  });

  useEffect(() => {
    if (!base) return;

    let isMounted = true;

    setState({ status: "loading" });

    getRates(base)
      .then((data) => {
        if (isMounted) {
          setState({
            status: "success",
            data,
          });
        }
      })
      .catch((error: Error) => {
        if (isMounted) {
          setState({
            status: "error",
            message: error.message,
          });
        }
      });

    return () => {
      isMounted = false;
    };
  }, [base]);

  return state;
}
