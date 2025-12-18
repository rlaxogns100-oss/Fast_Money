"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Write() {
  const router = useRouter();
  const [postType, setPostType] = useState<"사람 구해요" | "돈 구해요">("사람 구해요");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && content.trim()) {
      alert("게시글이 작성되었습니다!");
      router.push("/");
    } else {
      alert("제목과 내용을 입력해주세요.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f9fafb]">
      {/* 헤더 */}
      <header className="fixed top-0 w-full z-50 glass-morphism">
        <div className="max-w-screen-md mx-auto px-5 h-16 flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={() => router.push("/")}
              className="text-gray-500 hover:text-gray-900 transition mr-4"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <span className="font-bold text-lg">글쓰기</span>
          </div>
          <button
            onClick={handleSubmit}
            className="text-[#3182f6] font-bold text-sm hover:text-[#1b64da] transition"
          >
            완료
          </button>
        </div>
      </header>

      {/* 글쓰기 폼 */}
      <div className="pt-24 pb-12 px-5 max-w-screen-md mx-auto">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* 글 타입 선택 */}
            <div>
              <label className="block text-gray-500 text-xs font-bold mb-2 ml-1">
                어떤 글을 쓰실 건가요?
              </label>
              <div className="flex p-1 bg-gray-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setPostType("사람 구해요")}
                  className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${
                    postType === "사람 구해요"
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  사람 구해요 🙋‍♂️
                </button>
                <button
                  type="button"
                  onClick={() => setPostType("돈 구해요")}
                  className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${
                    postType === "돈 구해요"
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  돈 구해요 💸
                </button>
              </div>
            </div>

            {/* 제목 */}
            <div>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="제목을 입력해주세요."
                className="w-full py-3 border-b border-gray-100 text-lg font-bold placeholder-gray-300 focus:outline-none focus:border-[#3182f6] transition-colors"
              />
            </div>

            {/* 금액 (추가 필드) */}
            <div>
              <input
                type="text"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder={postType === "사람 구해요" ? "시급 또는 일급 (원)" : "필요한 금액 (원)"}
                className="w-full py-3 border-b border-gray-100 text-base font-medium placeholder-gray-300 focus:outline-none focus:border-[#3182f6] transition-colors"
              />
            </div>

            {/* 내용 */}
            <div>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="자세한 내용을 작성해주세요.&#13;&#10;(시간, 장소, 구체적인 조건 등)"
                className="w-full h-64 py-3 text-base text-gray-700 leading-relaxed placeholder-gray-300 focus:outline-none resize-none"
              />
            </div>
          </form>
        </div>

        {/* 하단 고정 버튼 (모바일 대응) */}
        <div className="fixed bottom-0 left-0 w-full p-5 bg-white border-t border-gray-100 md:hidden glass-morphism">
          <button
            onClick={handleSubmit}
            className="w-full py-3.5 bg-[#3182f6] text-white rounded-xl font-bold shadow-lg shadow-blue-500/20"
          >
            작성 완료
          </button>
        </div>
      </div>
    </div>
  );
}
