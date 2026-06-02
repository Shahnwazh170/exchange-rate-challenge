import { RatesResponse, ConversionResult } from "../types";
import { apiClient } from "./apiClient";


/**
 * TODO (candidate): Implement these API functions.
 *
 * They should call your backend routes and return typed responses.
 * Handle non-OK HTTP responses by throwing a descriptive Error.
 *
 * All three functions are called from hooks — you don't need to manage
 * loading or error state here, just fetch and return/throw.
 */

// export async function getRates(base: string): Promise<RatesResponse> {
//   // TODO: GET /api/rates?base={base}
//   return await fetch(`${BASE}/${base}`)
//     .then(res => {
//       if (!res.ok) {
//         return Promise.reject(new Error(`Failed to fetch rates for base ${base}: ${res.statusText}`));
//       }
//       return res.json();
//     });
// }

export async function getRates(
  base: string
): Promise<RatesResponse> {

  return apiClient.getRates(base);
}

export async function convertCurrency(
  from: string,
  to: string,
  amount: number
): Promise<ConversionResult> {

  return apiClient.convert(from, to, amount);
}



export async function getWatchlistRates(
  currencies: string[],
): Promise<RatesResponse> {
  // TODO: POST /api/rates/watchlist with body { currencies }
  throw new Error("Not implemented");
}
function then(arg0: (res: any) => any) {
  throw new Error("Function not implemented.");
}
