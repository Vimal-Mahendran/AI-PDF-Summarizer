"use client";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function ContentAccount() {
  const [searchValue, setSearchValue] = useState("");
  const router = useRouter();
  const accounts = [
    { id: 1, account: "cartrabbit.retainful@shopify.com" },
    { id: 2, account: "humbletree.service@shopify.com" },
  ];

  const filteredAccounts = accounts.filter((data) =>
    data.account.toLowerCase().includes(searchValue.toLowerCase())
  );
  const clickAccount = (domain: string) => {
    router.push(`/domain?domain=${encodeURIComponent(JSON.stringify(domain))}`);
  };
  return (
    <div className="w-[60%] h-full flex flex-col items-center overflow-auto no-scrollbar">
      <div className="w-60 h-60 ">
        <Image
          src="/account.svg"
          alt="Mybotify logo"
          width={300}
          height={300}
        />
      </div>
      <div>
        <div className="text-lg font-bold text-[#2E3E48] font-sans ">
          Account Info
        </div>
        <div className="text-xs text-[#2E3E48] font-sans ">
          manage accounts to ensure a streamlined experience across all your{" "}
          <br />
          services and the details to stay connected effortlessly.
        </div>
      </div>

      <div className="w-[100%] flex flex-row justify-center py-4">
        <div className="relative w-[72%]">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <FaSearch />
          </div>
          <Input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full pl-10 bg-white outline-none border-2 border-gray-200 rounded-md"
            placeholder="Search Account.."
          />
        </div>
      </div>
      <div className="flex-1 overflow-auto no-scrollbar pt-4 w-full max-w-[72%]">
        {filteredAccounts.length > 0 ? (
          filteredAccounts.map((data) => (
            <div key={data.id} className="space-y-1 pb-2">
              <div className="p-1 bg-white border border-gray-300 rounded-md shadow-sm flex justify-between items-center">
                <h3 className="font-normal text-sm text-[#2E3E48] break-words overflow-hidden overflow-wrap max-w-[80%]">
                  {data.account}
                </h3>
                <button
                  onClick={() => clickAccount(data.account)}
                  className="font-semibold text-[#2E3E48] px-4 py-2 rounded-md text-xs hover:bg-[#CAF389]"
                >
                  Account
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="py-4 text-center text-sm text-[#2E3E48]">
            No accounts found
          </div>
        )}
      </div>
    </div>
  );
}
