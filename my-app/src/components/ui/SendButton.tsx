"use client"

import { SendHorizontal } from 'lucide-react';

const SendButton = () => {
    return (
        <div className=" bg-[var(--color-lightgray)] 
            hover:bg-[var(--color-midgray)]
            rounded-full m-1 p-1 cursor-pointer">
            <SendHorizontal/>
        </div>
    );
};

export default SendButton;