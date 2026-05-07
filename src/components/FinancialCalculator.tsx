'use client';

import { useState, useEffect } from 'react';
import { calculateProjectFinancials } from '@/lib/calculator';

export default function FinancialCalculator() {
  const [capexItems, setCapexItems] = useState([{ name: 'Infrastructure', amount: 1000000 }]);
  const [opexItems, setOpexItems] = useState([{ name: 'Semences/Aliment', amount: 200000 }]);
  const [yield_qty, setYieldQty] = useState(5000);
  const [unitPrice, setUnitPrice] = useState(150);
  const [report, setReport] = useState<any>(null);

  useEffect(() => {
    const res = calculateProjectFinancials(
      capexItems.map(i => i.amount),
      opexItems.map(i => i.amount),
      yield_qty,
      unitPrice
    );
    setReport(res);
  }, [capexItems, opexItems, yield_qty, unitPrice]);

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mt-8">
      <h3 className="text-xl font-bold mb-6 text-gray-800">Simulateur Financier (DZD)</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-sm uppercase text-gray-500 mb-3">Investissement (CAPEX)</h4>
            {capexItems.map((item, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input
                  className="flex-1 text-sm p-2 border rounded"
                  value={item.name}
                  onChange={(e) => {
                    const newItems = [...capexItems];
                    newItems[i].name = e.target.value;
                    setCapexItems(newItems);
                  }}
                />
                <input
                  type="number"
                  className="w-32 text-sm p-2 border rounded"
                  value={item.amount}
                  onChange={(e) => {
                    const newItems = [...capexItems];
                    newItems[i].amount = Number(e.target.value);
                    setCapexItems(newItems);
                  }}
                />
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase text-gray-500 mb-3">Prévision Production</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-500">Quantité (kg/unités)</label>
                <input type="number" className="w-full p-2 border rounded" value={yield_qty} onChange={(e) => setYieldQty(Number(e.target.value))} />
              </div>
              <div>
                <label className="text-xs text-gray-500">Prix unitaire (DZD)</label>
                <input type="number" className="w-full p-2 border rounded" value={unitPrice} onChange={(e) => setUnitPrice(Number(e.target.value))} />
              </div>
            </div>
          </div>
        </div>

        {report && (
          <div className="bg-green-50 p-6 rounded-lg border border-green-100 flex flex-col justify-between">
            <div>
              <h4 className="font-semibold text-green-800 mb-4">Résultats du Projet</h4>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Revenu Brut:</span>
                  <span className="font-bold">{report.expectedRevenue.toLocaleString()} DZD</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Investissement Total:</span>
                  <span className="font-bold">{(report.totalCapex + report.totalOpex).toLocaleString()} DZD</span>
                </div>
                <div className="flex justify-between text-sm border-t pt-2 border-green-200">
                  <span>Bénéfice Net:</span>
                  <span className="font-bold text-green-700">{report.netProfit.toLocaleString()} DZD</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>ROI:</span>
                  <span className="font-bold text-blue-700">{report.roi.toFixed(1)}%</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-green-200">
              <p className="text-xs text-green-600 uppercase font-bold mb-2">Partage des bénéfices (50/50)</p>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-white p-3 rounded shadow-sm">
                  <p className="text-[10px] text-gray-400">INVESTISSEUR</p>
                  <p className="font-bold text-green-600">{report.investorShare.toLocaleString()}</p>
                </div>
                <div className="bg-white p-3 rounded shadow-sm">
                  <p className="text-[10px] text-gray-400">ENTREPRISE</p>
                  <p className="font-bold text-green-600">{report.companyShare.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
