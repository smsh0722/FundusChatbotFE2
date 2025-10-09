"use clinet";

import InputChat from "./ui/InputChat";
import Chat from "./ui/Chat";

const ChatList =  () =>{

    return (
        <div className="bg-[var(--color-box)] h-full rounded-xl p-2 flex flex-col">
            {/* Chat List*/}
            <div className="flex-1 overflow-auto">
                Chat
            </div>
            {/* Input Chat */}
            <div className="mt-2">
                <InputChat/>
            </div>
        </div>
    )
}

export default ChatList;