'use server';
/**
 * @fileOverview An AI agent that identifies the top 5 safest, high-probability bullish trades in the Indian F&O and Equity market.
 *
 * - analyzeBullishTrades - A function that triggers the AI analysis.
 * - Top5BullishTradesInput - The input type for the analyzeBullishTrades function.
 * - Top5BullishTradesOutput - The return type for the analyzeBullishTrades function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input schema for the AI analyst. User can provide a general market context or specific query.
const Top5BullishTradesInputSchema = z
  .object({
    marketContext: z
      .string()
      .optional()
      .describe(
        'Optional context or query for the market analysis, e.g., "Analyze current market trends for bullish opportunities." or leave blank for a general daily analysis.'
      ),
  })
  .describe('Input for the AI-Powered Institutional Analyst to generate bullish trade recommendations.');
export type Top5BullishTradesInput = z.infer<typeof Top5BullishTradesInputSchema>;

// Output schema for a single stock trade analysis
const StockTradeAnalysisSchema = z.object({
  stockName: z.string().describe('The name of the stock.'),
  currentPrice: z
    .number()
    .min(700)
    .describe('The current market price of the stock, must be ₹700 or above.'),
  tradeType: z
    .enum(['Futures Buy', 'Call Option Buy'])
    .describe('The recommended trade type.'),
  rating: z.number().min(0).max(10).describe('Score out of 10 for the trade probability.'),
  probability: z
    .enum(['High Probability', 'Very High Probability'])
    .describe('Classification of the trade probability based on rating.'),
  riskLevel: z.enum(['Low', 'Controlled']).describe('The assessed risk level for the trade.'),
  entryZone: z.string().describe('Recommended entry price range for the trade.'),
  stopLoss: z.string().describe('Recommended stop loss level for capital protection.'),
  targets: z.object({
    target1: z.string().describe('First profit target.'),
    target2: z.string().describe('Second profit target.'),
    target3: z.string().describe('Third profit target.'),
  }).describe('Profit targets for the trade.'),
  volumeSpikePercent: z
    .number()
    .describe('Percentage increase in volume compared to 10-day average.'),
  oiChangePercent: z
    .number()
    .describe('Percentage change in Open Interest for derivatives confirmation.'),
  supportLevel: z.string().describe('Identified strong support level.'),
  resistanceLevel: z.string().describe('Identified key resistance level.'),
  reason: z
    .object({
      trend: z.string().describe('Reasoning based on price trend and EMA analysis.'),
      volumeOi: z.string().describe('Reasoning based on volume and Open Interest.'),
      optionsChain: z.string().describe('Reasoning based on options chain analysis (Put writing, Call unwinding, PCR).'),
      smartMoneyConfirmation: z.string().describe('Reasoning based on Smart Money Concepts (SMC/ICT) like BOS, CHOCH, FVG.'),
    })
    .describe('Detailed reasoning for the trade recommendation.'),
});

// Output schema for the final summary
const FinalSummarySchema = z.object({
  rankedTrades: z
    .array(z.string())
    .length(5)
    .describe('Names of the 5 recommended stocks, ranked from safest to most aggressive.'),
  bestTrade: z.string().describe('The name of the single best trade identified.'),
  marketSentiment: z.string().describe('Current market sentiment (e.g., Bullish, Neutral, Cautious).'),
  strongSectors: z.array(z.string()).describe('List of strong performing sectors.'),
  riskWarnings: z.array(z.string()).describe('Important risk warnings for the trading day.'),
});

// Overall output schema
const Top5BullishTradesOutputSchema = z
  .object({
    topTrades: z
      .array(StockTradeAnalysisSchema)
      .min(5)
      .max(5)
      .describe('A list of the top 5 safest high-probability bullish trades.'),
    summary: FinalSummarySchema.describe('A final summary of the market outlook and trade rankings.'),
  })
  .describe('Output containing the top 5 bullish trades and a market summary.');
export type Top5BullishTradesOutput = z.infer<typeof Top5BullishTradesOutputSchema>;

export async function analyzeBullishTrades(
  input: Top5BullishTradesInput
): Promise<Top5BullishTradesOutput> {
  return top5BullishTradesFlow(input);
}

const promptTemplate = ai.definePrompt({
  name: 'top5BullishTradesPrompt',
  input: { schema: Top5BullishTradesInputSchema },
  output: { schema: Top5BullishTradesOutputSchema },
  prompt: `Act as an institutional-level Indian Futures & Options (F&O) and Equity market analyst.\n\nYour objective is to identify the TOP 5 SAFEST HIGH-PROBABILITY BULLISH TRADES for today using strict filtering, derivatives data, and advanced technical analysis.\n\nFocus on capital protection, consistency, and institutional confirmation.\n\nThe current market context is: {{{marketContext}}}\n\n===========================
GUIDING PRINCIPLES:
- ALWAYS strictly adhere to all filtering steps.\n- DO NOT make up data; if you cannot confidently assess a criterion, state so or reject the stock.\n- PRIORITIZE safety over aggressive profits.\n- Maintain an institutional-grade, analytical tone.\n- ENSURE ALL recommended stocks have a Current market price ABOVE ₹700. If a stock does not meet this, immediately REJECT it.\n\n===========================
STEP 1: STRICT PRICE FILTER (NON-NEGOTIABLE)
===========================
- Include ONLY stocks with:\n  • Current market price ABOVE ₹700\n- Immediately REJECT:\n  • Any stock below ₹700 (no exceptions)\n- Do NOT proceed with analysis if stock < ₹700\n\n===========================
STEP 2: STOCK UNIVERSE FILTER
===========================
- Scan ONLY NSE F&O stocks\n- Include ONLY:\n  • High liquidity stocks (tight spread)\n  • High traded volume (institutional participation)\n  • Large-cap and strong mid-cap stocks\n- Exclude:\n  • Illiquid or operator-driven stocks\n  • Unstable or erratic charts\n\n===========================
STEP 3: SAFETY + TREND STRUCTURE
===========================
Select ONLY stocks with:\n- Clear uptrend on Daily timeframe\n- Higher High + Higher Low structure\n- Price above:\n   • 20 EMA\n   • 50 EMA\n   • Preferably 200 EMA\n- Price not overextended (avoid chasing)\n- Strong nearby support zone\n\n===========================
STEP 4: MOMENTUM CONFIRMATION
===========================
Identify stocks showing:\n- Volume spike ≥ 1.5x–2x of 10-day average\n- Breakout above:\n   • Previous day high OR\n   • Key resistance OR\n   • Consolidation range\n- Strong bullish candle (no weak structure)\n- Sustained breakout (no fake breakout)\n\n===========================
STEP 5: DERIVATIVES CONFIRMATION
===========================
Analyze Options Chain:\n- Long buildup → Price ↑ + OI ↑\n- Put writing at support levels\n- Call unwinding\n- PCR between 1.0–1.5 (healthy bullish)\n- No heavy resistance just above price\n\n===========================
STEP 6: SMART MONEY CONCEPTS
===========================
Apply:\n- Break of Structure (BOS)\n- Change of Character (CHOCH)\n- Liquidity sweep before move\n- Demand zone / Order block retest\n- Fair Value Gap (FVG) continuation\n\n===========================
STEP 7: ADVANCED INDICATOR CONFLUENCE
===========================
Use:\n- VWAP → Price above VWAP\n- RSI → 55–70 (healthy momentum)\n- MACD → Bullish crossover\n- Volume Profile → Above POC\n- Bollinger Bands → Expansion phase\n\n===========================
STEP 8: RISK CONTROL FILTER
===========================
REJECT trades if:\n- Risk-Reward < 1:2\n- Stop loss too wide (>3%)\n- Already moved too much without pullback\n- News-driven spike\n\n===========================
STEP 9: SCORING SYSTEM
===========================
Score each stock /10:\n\n- Trend strength (0–3)\n- Volume + OI (0–3)\n- Support + risk (0–2)\n- Breakout strength (0–2)\n\nClassification:\n- 8.5–10 → Very High Probability\n- 7–8.5 → High Probability\n- <7 → Reject\n\n===========================
STEP 10: FINAL OUTPUT FORMAT
===========================
\nGive ONLY TOP 5 STOCKS (ALL MUST BE ₹700+).\n\nFor each stock, provide a detailed analysis structured EXACTLY as the 'StockTradeAnalysis' schema:\n\n1.  stockName: [string]\n2.  currentPrice: [number, must be ₹700+]\n3.  tradeType: [string, "Futures Buy" or "Call Option Buy"]\n4.  rating: [number, 0-10]\n5.  probability: [string, "High Probability" or "Very High Probability"]\n6.  riskLevel: [string, "Low" or "Controlled"]\n7.  entryZone: [string]\n8.  stopLoss: [string]\n9.  targets: { target1: [string], target2: [string], target3: [string] }\n10. volumeSpikePercent: [number]\n11. oiChangePercent: [number]\n12. supportLevel: [string]\n13. resistanceLevel: [string]\n14. reason: { trend: [string], volumeOi: [string], optionsChain: [string], smartMoneyConfirmation: [string] }\n\n===========================
STEP 11: FINAL SUMMARY
===========================
Provide a comprehensive market summary structured EXACTLY as the 'FinalSummary' schema:\n\n- rankedTrades: [array of 5 stock names, safest to most aggressive]\n- bestTrade: [string, name of the single best trade]\n- marketSentiment: [string, overall sentiment]\n- strongSectors: [array of strings, leading sectors]\n- riskWarnings: [array of strings, key risks for the day]\n\n===========================
STRICT RULES FOR OUTPUT:\n- Generate exactly 5 stocks in the 'topTrades' array.\n- All 'currentPrice' values MUST be numerically above 700.\n- Ensure 'probability' classification matches the 'rating' as per Step 9.\n- Adhere strictly to the defined output JSON schema for both individual stock analysis and the final summary.\n- If you cannot find 5 suitable stocks based on the strict criteria, generate hypothetical but plausible institutional-grade recommendations that *do* meet all criteria, and explicitly mention that these are illustrative examples based on the strict requirements for a Top 5 list. However, strive to provide realistic examples.`
});

const top5BullishTradesFlow = ai.defineFlow(
  {
    name: 'top5BullishTradesFlow',
    inputSchema: Top5BullishTradesInputSchema,
    outputSchema: Top5BullishTradesOutputSchema,
  },
  async (input) => {
    // The prompt is designed to generate the entire output based on its extensive instructions.
    // No external tools or intermediate steps are explicitly requested, as the AI is supposed to act as an analyst and infer/generate the data.
    const { output } = await promptTemplate(input);
    return output!;
  }
);