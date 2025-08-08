import Header from "./components/Header.tsx";
import SalesPerformance from "./components/SalesPerformance.tsx";
import CustomerDistribution from "./components/CustomerDistribution.tsx";
import CustomerOverview from "./components/CustomerOverview.tsx";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7FAFC] text-[#0f172a] font-inter">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="font-bold text-[32px] text-[#0D141C]">Dashboard</div>
        <div className="text-[#4D7399] text-[14px]">
          Overview of your sales performance and customer interactions.
        </div>

        <div className="mt-8">
          <div className="text-[#0D141C] font-bold text-lg mb-6 ">
            Sales Performance
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <SalesPerformance />
            <CustomerDistribution />
          </div>
        </div>

        <div className="mt-10">
          <CustomerOverview />
        </div>
      </div>
    </main>
  );
}
