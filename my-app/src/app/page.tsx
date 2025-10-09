import ChatList from "@/components/ChatList";
import FundusList from "@/components/FundusList";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex h-full">
      <div className="flex-1 p-4">
        <FundusList/>
      </div>
      <div className="flex-1 py-4 pr-4 pb-4">
        <ChatList/>
      </div>
    </div>
  );
}
