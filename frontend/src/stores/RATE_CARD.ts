import type { APITargetPayoutsType, OutcomeKeyType, PayoutInterval } from "@/types";

/**
 * Notional rate card shown on the Payment Rates page, in the backend's /targets shape, for the static
 * (ingest) site, which has no backend. Source: "Rate Card_Notional_for Outcome Toolkit.docx" (Dec. 2026).
 *
 * Every outcome assumes a $15M program plus a $30M Outcome Buyers reward pool (2:1 match).
 * targetRate is a fraction (0.05 = 5%), except cardio, where it is in percentage points (0.5 = 0.5
 * percentage point), as the backend stored it.
 */
const MAXIMUM_PAYOUT: Record<Exclude<PayoutInterval, "baseline">, number> = {
  "6": 3_750_000,
  "12": 3_750_000,
  "18": 7_500_000,
  "24": 7_500_000,
  "30": 11_250_000,
  "36": 11_250_000,
  total: 45_000_000,
};

/** Target improvement for each period; "total" is the overall target. */
const TARGET_RATE: Record<OutcomeKeyType, Record<Exclude<PayoutInterval, "baseline">, number>> = {
  alcohol: { "6": 0.05, "12": 0.05, "18": 0.1, "24": 0.1, "30": 0.15, "36": 0.15, total: 0.1 },
  cardio: { "6": 0.5, "12": 0.5, "18": 1.0, "24": 1.0, "30": 1.5, "36": 1.5, total: 1.0 },
  opioid: { "6": 0.05, "12": 0.05, "18": 0.1, "24": 0.1, "30": 0.15, "36": 0.15, total: 0.1 },
  soc: { "6": 0.1, "12": 0.1, "18": 0.2, "24": 0.2, "30": 0.3, "36": 0.3, total: 0.2 },
};

export const RATE_CARD: APITargetPayoutsType = {
  targets: Object.entries(TARGET_RATE).flatMap(([outcome, rates]) =>
    Object.entries(rates).map(([period, target_rate]) => ({
      outcome: outcome as OutcomeKeyType,
      period: period as PayoutInterval,
      minimum_payout: 0,
      maximum_payout: MAXIMUM_PAYOUT[period as keyof typeof MAXIMUM_PAYOUT],
      target_rate,
    }))
  ),
};
