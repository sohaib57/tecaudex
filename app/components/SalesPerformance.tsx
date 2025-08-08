"use client";

import { userData } from "../utils/UserData.js";

export default function SalesPerformance() {
  // Group monthly sales into quarters
  const quarters = {
    Q1: ["January", "February", "March"],
    Q2: ["April", "May", "June"],
    Q3: ["July", "August", "September"],
    Q4: ["October", "November", "December"],
  };

  // Sum all users' sales into quarterly totals
  const quarterSales = Object.fromEntries(
    Object.entries(quarters).map(([q, months]) => {
      const total = userData.reduce((sum, user) => {
        const qSales = user.salesPerMonth
          .filter((m) => months.includes(m.month))
          .reduce((acc, m) => acc + m.sales, 0);
        return sum + qSales;
      }, 0);
      return [q, total];
    })
  );

  // Total sales this year
  const totalSales = Object.values(quarterSales).reduce((a, b) => a + b, 0);

  // Calculate max for bar heights
  const maxSales = Math.max(...Object.values(quarterSales));

  return (
    <div className="p-6 border-[#CFDBE8] border-1 rounded-xl">
      <h2 className="font-medium text-lg text-[#0D141C] mb-4">
        Quarterly Sales
      </h2>

      <div>
        <p className="text-2xl font-bold">${totalSales.toLocaleString()}</p>
        <p className="text-sm text-[#4D7399]">
          Last Quarter{" "}
          <span className="text-green-600 font-semibold">+15%</span>
        </p>

        <div className="flex gap-4 mt-4 items-end h-28">
          {Object.entries(quarterSales).map(([q, value]) => {
            const height = maxSales ? Math.round((value / maxSales) * 100) : 0;

            return (
              <div key={q} className="flex flex-col items-center">
                <div
                  className="w-6 bg-gray-600 rounded-t"
                  style={{ height: `${height}%` }}
                />
                <span className="text-xs mt-1 text-[#4D7399] font-bold">
                  {q}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
