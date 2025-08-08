"use client";

import { userData } from "../utils/UserData.js";

export default function CustomerOverview() {
  return (
    <>
      <h2 className="text-[#0D141C] font-bold text-lg mb-6">
        Customer Overview
      </h2>

      <div className="p-6 border-[#CFDBE8] border-1 rounded-xl">
        <div className="overflow-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-[#0D141C] p-2">
              <tr>
                <th className="py-2">Name</th>
                <th>Contact</th>
                <th>Last Interaction</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {userData.map((user) => (
                <tr
                  key={user.contact}
                  className="border-b border-[#CFDBE8] last:border-none"
                >
                  <td className="py-2">{user.name}</td>
                  <td>{user.contact}</td>
                  <td>{user.lastInteraction}</td>
                  <td>
                    <span
                      className={`inline-block w-[84px] text-center px-4 py-1 text-xs font-medium rounded-full ${
                        user.status.toLowerCase() === "active"
                          ? "bg-[#E8EDF2] text-[#0D141C]"
                          : "bg-[#E8EDF2] text-[#0D141C]"
                      }`}
                    >
                      {user.status.charAt(0).toUpperCase() +
                        user.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
