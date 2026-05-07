export interface FinancialReport {
  totalCapex: number;
  totalOpex: number;
  expectedRevenue: number;
  grossProfit: number;
  netProfit: number;
  roi: number; // Percentage
  investorShare: number; // 50%
  companyShare: number; // 50%
}

export function calculateProjectFinancials(
  capex: number[],
  opex: number[],
  expectedYield: number, // in kg or units
  unitPrice: number
): FinancialReport {
  const totalCapex = capex.reduce((a, b) => a + b, 0);
  const totalOpex = opex.reduce((a, b) => a + b, 0);
  const totalInvestment = totalCapex + totalOpex;

  const expectedRevenue = expectedYield * unitPrice;
  const netProfit = expectedRevenue - totalInvestment;

  const roi = totalInvestment > 0 ? (netProfit / totalInvestment) * 100 : 0;

  const investorShare = netProfit > 0 ? netProfit * 0.5 : 0;
  const companyShare = netProfit > 0 ? netProfit * 0.5 : 0;

  return {
    totalCapex,
    totalOpex,
    expectedRevenue,
    grossProfit: expectedRevenue - totalOpex,
    netProfit,
    roi,
    investorShare,
    companyShare
  };
}

/**
 * Specific calculation for sheep production (grazing/breeding)
 */
export function calculateSheepFinancials(
  purchasePrice: number,
  count: number,
  monthlyFeedCostPerSheep: number,
  months: number,
  expectedSalePricePerSheep: number,
  estimatedLossRate: number // 0.05 for 5%
): FinancialReport {
  const totalCapex = purchasePrice * count;
  const survivors = count * (1 - estimatedLossRate);
  const totalOpex = monthlyFeedCostPerSheep * count * months; // Simplified: feed all initially

  const expectedRevenue = survivors * expectedSalePricePerSheep;
  const totalInvestment = totalCapex + totalOpex;
  const netProfit = expectedRevenue - totalInvestment;

  const roi = (netProfit / totalInvestment) * 100;

  return {
    totalCapex,
    totalOpex,
    expectedRevenue,
    grossProfit: expectedRevenue - totalOpex,
    netProfit,
    roi,
    investorShare: netProfit * 0.5,
    companyShare: netProfit * 0.5
  };
}
