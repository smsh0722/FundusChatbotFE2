"use client";

import React, { useRef, useState } from "react";
import SendButton from "./SendButton";

const InputChat = () => {
  const [text, setText] = useState("");
  const taRef = useRef<HTMLTextAreaElement>(null);

  // textarea 자동 리사이즈 (max 높이까지)
  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const el = taRef.current;
    if (!el) return;
    el.style.height = "auto";                 // 높이 초기화
    el.style.height = `${el.scrollHeight}px`; // 내용만큼 확장
    setText(e.target.value);
  };

  const SendChat = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if ( text.length === 0 ) return;
    console.log(text); // DEBUG
    // TODO: Send text

    // Reset
    setText("");
    
    // 높이 원복
    if (taRef.current) {
      taRef.current.style.height = "auto";
    }
  };

  return (
    <form onSubmit={SendChat} className="w-full">
      <div className="flex flex-col items-end w-full px-3 py-2 rounded-2xl bg-[var(--color-gray)]">
        {/* 입력 영역 */}
        <textarea
          ref={taRef}
          value={text}
          onChange={handleInput}
          placeholder="Type Your Question.."
          rows={1}
          className="
            w-full bg-transparent text-base
            outline-none border-0 resize-none
            overflow-y-auto
            max-h-60 leading-normal
          "
        />
        {/* 전송 버튼 */}
        <button
          type="submit"
          className="shrink-0 outline-none focus:outline-none"
        >
          <SendButton />
        </button>
      </div>
    </form>
  );
};

export default InputChat;
