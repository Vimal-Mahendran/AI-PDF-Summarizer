"use client";

import { useState } from "react";
import SideBar from "@/components/account/common/side_bar";
import ChatBar from "@/components/account/common/chat_bar";
import HeaderWithPopovers from "../../common/header";
import ContentAccount from "@/components/account/account_tab/content";

import Footer from "../../common/footer";

export default function AccountHome() {
  const [activeTab, setActiveTab] = useState("account");

  return (
    <div className="w-full h-full bg-[#F1F5F2]">
      <HeaderWithPopovers />
      <div className="flex h-[90%]">
        <div className="w-[14%] h-full">
          <SideBar activeTab={activeTab} onClickTab={setActiveTab} />
        </div>

        <div className="w-[61%] h-full flex flex-col items-center py-4 border-r-2 border-gray-300 ">
          <ContentAccount />
          <Footer />
        </div>
        <ChatBar addAccountChat={""} />
      </div>
    </div>
  );
}
