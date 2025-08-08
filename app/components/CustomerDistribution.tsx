"use client";

import { userData } from "../utils/UserData.js";

export default function CustomerDistribution() {
  // Count customers by region
  const regionCounts = userData.reduce((acc, user) => {
    const region = user.region.toLowerCase();
    acc[region] = (acc[region] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  //Total customers
  const totalCustomers = userData.length;

  //Predefined display order
  const regions = ["north", "south", "east", "west"];

  return (
    <div className="p-6 border-[#CFDBE8] border-1 rounded-xl">
      <h2 className="font-medium text-lg text-[#0D141C] mb-2">
        Customer Distribution by Region
      </h2>
      <p className="text-2xl font-bold">{totalCustomers} Customers</p>
      <p className="text-sm text-gray-500 mt-1">
        Current <span className="text-green-600 font-semibold">+5%</span>
      </p>

      <div className="mt-4 space-y-2">
        {regions.map((region) => {
          const count = regionCounts[region] || 0;
          const percentage = totalCustomers
            ? Math.round((count / totalCustomers) * 100)
            : 0;

          return (
            <div key={region}>
              <p className="text-sm text-gray-500">
                {region.charAt(0).toUpperCase() + region.slice(1)}
              </p>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gray-600 rounded-full"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
