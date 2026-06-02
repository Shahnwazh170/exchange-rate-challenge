import { Router, Request, Response } from "express";
import { calculateConversion, fetchRates } from "../services/ratesService";

const router = Router();

// ─────────────────────────────────────────────
// GET /api/rates?base=USD
// ─────────────────────────────────────────────

/**
 * TODO (candidate): Implement this route.
 *
 * Steps:
 *  1. Read and validate the `base` query param (default to 'USD' if missing)
 *  2. Call fetchRates() from the service layer
 *  3. Transform the raw external response into your RatesResponse shape
 *  4. Handle errors — return a meaningful status + message on failure
 *
 * Example response shape (your design):
 *  { base: 'USD', updatedAt: '...', rates: { EUR: 0.92, INR: 83.12, ... } }
 */

router.get("/", async (req, res) => {
  try {
    const base = String(req.query.base || "USD").toUpperCase();

    const data = await fetchRates(base);

    return res.json({
      base: data.base_code,
      updatedAt: data.time_last_update_utc,
      rates: data.rates,
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to fetch rates",
    });
  }
});

// ─────────────────────────────────────────────
// GET /api/rates/convert?from=USD&to=INR&amount=100
// ─────────────────────────────────────────────

/**
 * TODO (candidate): Implement this route.
 *
 * Steps:
 *  1. Read and validate `from`, `to`, and `amount` query params
 *  2. Fetch rates and use calculateConversion() from the service
 *  3. Return a ConversionResult response
 *  4. Think about edge cases: same currency, invalid codes, amount <= 0
 */
router.get("/convert", async (req: Request, res: Response) => {
  try {
    const from = String(req.query.from || "").toUpperCase();

    const to = String(req.query.to || "").toUpperCase();

    const amount = Number(req.query.amount);

    if (!from || !to) {
      return res.status(400).json({
        error: "Both from and to currencies are required",
      });
    }

    if (isNaN(amount) || amount <= 0) {
      return res.status(400).json({
        error: "Amount must be a valid positive number",
      });
    }

    if (from === to) {
      return res.json({
        from,
        to,
        amount,
        rate: 1,
      });
    }

    const ratesResponse = await fetchRates(from);
    const rate = ratesResponse.rates[to];
 

    return res.json({
      from,
      to,
      amount,
      rate,
    });
  } catch (error) {
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Internal server error",
    });
  }
});

// ─────────────────────────────────────────────
// POST /api/rates/watchlist
// Body: { currencies: string[] }
// ─────────────────────────────────────────────

/**
 * TODO (candidate): Implement this route.
 *
 * Steps:
 *  1. Parse and validate the request body
 *  2. Fetch rates for USD base (or let caller specify?)
 *  3. Filter the rates to only include the requested currencies
 *  4. Return the filtered result
 *
 * Bonus: what should happen if a requested currency doesn't exist?
 */
router.post("/watchlist", async (req: Request, res: Response) => {
  // TODO
  res.status(501).json({ error: "Not implemented" });
});

export default router;
