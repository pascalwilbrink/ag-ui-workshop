import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

interface RateEntry {
  term: 10 | 20 | 30;
  type: 'annuity' | 'linear';
  rate: number;
}

// Mocked Dutch mortgage market rates (fixed period = term, NHG applicable on ≤ 30yr)
const MARKET_RATES: RateEntry[] = [
  { term: 10, type: 'annuity', rate: 3.52 },
  { term: 10, type: 'linear', rate: 3.48 },
  { term: 20, type: 'annuity', rate: 3.78 },
  { term: 20, type: 'linear', rate: 3.74 },
  { term: 30, type: 'annuity', rate: 3.95 },
  { term: 30, type: 'linear', rate: 3.91 },
];

export const fetchMarketRatesTool = createTool({
  id: 'fetchMarketRates',
  description: `Fetches current market mortgage interest rates for all supported term and type combinations.
    Returns a list of rates the agent can pass to the showRateComparison frontend tool.
    Optionally include the customer's current term and type so the frontend can highlight their selection.`,
  inputSchema: z.object({
    currentTerm: z.number().optional().describe("Customer's currently selected term in years"),
    currentType: z.string().optional().describe("Customer's currently selected mortgage type"),
  }),
  execute: async (args) => {
    return {
      rates: MARKET_RATES,
      currentTerm: args.currentTerm ?? null,
      currentType: args.currentType ?? null,
      fetchedAt: new Date().toISOString(),
    };
  },
});
