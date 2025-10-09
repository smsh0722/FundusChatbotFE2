"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import FundustNode from "./ui/FundusNode";

type FundusItem = {
  header: string;
  leftUrl: string;
  rightUrl: string;
  leftDescription: string;
  rightDescription: string;
};

type FundusResponse = {
  fundusNodes: FundusItem[];
};

const FUNDUS_LIST_API =
  process.env.NEXT_PUBLIC_FUNDUS_API ?? "http://localhost:5000/fundus-list";
const FUNDUS_UPLOAD_API =
  process.env.NEXT_PUBLIC_FUNDUS_UPLOAD_API ?? "http://localhost:5000/upload-pair";

export default function FundusList() {
  const [nodes, setNodes] = useState<FundusItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingList, setLoadingList] = useState<boolean>(true);

  // 업로드 상태
  const [leftFile, setLeftFile] = useState<File | null>(null);
  const [rightFile, setRightFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoadingList(true);
        const res = await fetch(FUNDUS_LIST_API, { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json: FundusResponse = await res.json();
        setNodes(json.fundusNodes ?? []);
      } catch (e: any) {
        setError(e?.message ?? "fetch failed");
        setNodes([]);
      } finally {
        setLoadingList(false);
      }
    })();
  }, []);

  const leftPreview = useMemo(
    () => (leftFile ? URL.createObjectURL(leftFile) : null),
    [leftFile]
  );
  const rightPreview = useMemo(
    () => (rightFile ? URL.createObjectURL(rightFile) : null),
    [rightFile]
  );

  const canSubmit = !!leftFile && !!rightFile && !uploading;

  const handleSubmit = async () => {
    if (!leftFile || !rightFile) return;
    setUploadError(null);
    setUploading(true);
    try {
      const form = new FormData();
      form.append("left", leftFile);
      form.append("right", rightFile);

      // 서버는 fundusNodes 배열을 반환한다고 가정
      const res = await fetch(FUNDUS_UPLOAD_API, { method: "POST", body: form });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json: FundusResponse = await res.json();

      setNodes(json.fundusNodes ?? []);
      // 업로드 입력 초기화
      setLeftFile(null);
      setRightFile(null);
    } catch (e: any) {
      setUploadError(e?.message ?? "upload failed");
    } finally {
      setUploading(false);
    }
  };

  const isEmpty = nodes && nodes.length === 0;

  return (
    <div className="bg-[var(--color-box)] h-full rounded-xl p-4 space-y-6">


      {/* 오류 */}
      {error && !isEmpty && (
        <div className="text-sm text-red-600">데이터 로드 실패: {error}</div>
      )}

      {/* 빈 목록이면 업로드 화면 */}
      {isEmpty && (
        <div className="space-y-5">
            {/* 헤더 */}
            <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
                Upload
            </h2>
            {loadingList && <span className="text-sm opacity-70">불러오는 중…</span>}
            </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* LEFT UPLOAD */}
            <div className="rounded-2xl p-4 shadow-sm border flex flex-col gap-3">
              <span className="text-base font-bold opacity-70">Left Eye</span>

              <label className="border border-dashed rounded-xl p-4 h-56 flex flex-col items-center justify-center cursor-pointer hover:bg-black/5 transition">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setLeftFile(e.target.files?.[0] ?? null)}
                />
                {leftPreview ? (
                  <Image
                    src={leftPreview}
                    alt="left preview"
                    width={220}
                    height={220}
                    className="rounded-lg object-contain"
                  />
                ) : (
                  <span className="text-sm opacity-70">왼쪽 눈 이미지 업로드</span>
                )}
              </label>

              {leftFile && (
                <div className="text-xs opacity-70 break-all">
                  선택됨: {leftFile.name}
                </div>
              )}
            </div>

            {/* RIGHT UPLOAD */}
            <div className="rounded-2xl p-4 shadow-sm border flex flex-col gap-3">
              <span className="text-base font-bold opacity-70">Right Eye</span>

              <label className="border border-dashed rounded-xl p-4 h-56 flex flex-col items-center justify-center cursor-pointer hover:bg-black/5 transition">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setRightFile(e.target.files?.[0] ?? null)}
                />
                {rightPreview ? (
                  <Image
                    src={rightPreview}
                    alt="right preview"
                    width={220}
                    height={220}
                    className="rounded-lg object-contain"
                  />
                ) : (
                  <span className="text-sm opacity-70">오른쪽 눈 이미지 업로드</span>
                )}
              </label>

              {rightFile && (
                <div className="text-xs opacity-70 break-all">
                  선택됨: {rightFile.name}
                </div>
              )}
            </div>
          </div>

          {uploadError && (
            <div className="text-sm text-red-600">업로드 실패: {uploadError}</div>
          )}

          <div className="flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={!canSubmit}
              className="px-4 py-2 rounded-lg 
                shadow-sm border text-sm font-medium disabled:opacity-50 
                disabled:cursor-not-allowed hover:bg-black/5 transition
                cursor-pointer"
            >
              {uploading ? "Sending…" : "Send" }
            </button>
          </div>
        </div>
      )}

      {/* 데이터가 있으면 목록 렌더 */}
      {nodes && nodes.length > 0 && (
        <div className="space-y-8">
          {nodes.map((item, idx) => (
            <FundustNode
              key={idx}
              header={item.header}
              leftFundus={item.leftUrl}
              rightFundus={item.rightUrl}
              leftDescription={item.leftDescription}
              rightDescription={item.rightDescription}
            />
          ))}
        </div>
      )}
    </div>
  );
}
