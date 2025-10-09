'use client'

import React from "react";
import Image from "next/image";

interface FundusProps{
  header: string;
  leftFundus: string;
  rightFundus: string;
  leftDescription: string;
  rightDescription: string;
  displaySize?: number; // 이미지 표시 크기(정사각), 기본 360
}

const FundustNode: React.FC<FundusProps> = ({
  header,
  leftFundus,
  rightFundus,
  leftDescription,
  rightDescription,
  displaySize = 360,
}) =>{
  return (
    <section className="space-y-4">
      <p className="font-bold text-2xl">{header}</p>

      {/* 좌우 2열(모바일 1열) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* LEFT */}
        <div className="flex flex-col gap-3 rounded-2xl p-4 shadow-sm border">
          <span className="text-sm font-medium opacity-70">Left Eye</span>
          <div className="w-full flex justify-center">
            <Image
              src={leftFundus}
              alt="Left fundus"
              width={displaySize}
              height={displaySize}
              className="rounded-lg shadow border object-contain"
            />
          </div>
          <p className="text-sm leading-6 whitespace-pre-line">{leftDescription}</p>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col gap-3 rounded-2xl p-4 shadow-sm border">
          <span className="text-sm font-medium opacity-70">Right Eye</span>
          <div className="w-full flex justify-center">
            <Image
              src={rightFundus}
              alt="Right fundus"
              width={displaySize}
              height={displaySize}
              className="rounded-lg shadow border object-contain"
            />
          </div>
          <p className="text-sm leading-6 whitespace-pre-line">{rightDescription}</p>
        </div>
      </div>
    </section>
  );
};

export default FundustNode;
