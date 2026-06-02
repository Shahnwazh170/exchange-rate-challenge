import { RatesResponse } from "../types";

interface RatesTableProps {
  data: RatesResponse;
}

/**
 * TODO (candidate): Implement this component.
 *
 * It receives rates data and should render a table showing
 * each currency code and its exchange rate.
 *
 * Think about:
 *  - How to format numbers (too many decimal places looks noisy)
 *  - Sorting (alphabetical? by rate?)
 *  - What to highlight or call out in the UI
 */
export function RatesTable({ data }: RatesTableProps) {

  const visibleCurrencies = ['USD', 'EUR', 'GBP', 'INR'];
  const filteredRates = Object.entries(data.rates)
    .filter(([currency]) =>
      visibleCurrencies.includes(currency)
    )
    .sort(([a], [b]) => a.localeCompare(b));


  return (
    <div>
      {/* <p style={{ color: "#888" }}>[RatesTable] Not implemented yet</p> */}
      {/* <pre style={{ fontSize: 12 }}>{JSON.stringify(data, null, 2)}</pre> */}

      <p>
        Base Currency: <strong>{data.base_code}</strong>
      </p>

      <table>
        <thead>
          <tr>
            <th>Currency</th>
            <th>Exchange Rate</th>
          </tr>
        </thead>

        <tbody>
          {filteredRates.map(([currency, rate]) => (
            <tr key={currency}>
              <td>{currency}</td>
              <td>{rate.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    
  );
}
