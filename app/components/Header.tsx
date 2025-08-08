import Image from "next/image";

export default function Header() {
  return (
    <div className="flex justify-between items-center border-b-2 border-[#E5E8EB] px-[30px] py-4">
      <h1 className="text-xl font-semibold text-gray-800">Test Task</h1>

      <div className="flex items-center gap-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 rounded-[12px] bg-[#E8EDF2] focus:outline-none focus:ring-2 focus:ring-blue-400 w-[160px]"
          />
          <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
            🔍
          </span>
        </div>

        <button className="p-2 bg-[#E8EDF2] rounded-[20px] shadow-sm hover:bg-[#dce4eb] transition">
          
           <Image
            src="/assets/icons/bell-icon.png"
            alt="Picture of the author"
            width={14}
            height={14}
            className="object-cover"
          />
        </button>

        <div className="w-8 h-8 rounded-full bg-gray-300 overflow-hidden relative">
          <Image
            src="/assets/images/profile.png"
            alt="Picture of the author"
            width={32}
            height={32}
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
