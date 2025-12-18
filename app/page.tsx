"use client";

import { useState } from "react";
import Link from "next/link";

type PostType = "사람 구해요" | "돈 구해요";

interface Post {
  id: number;
  title: string;
  type: PostType;
  date: string;
  amount?: string;
  location?: string;
  author: string;
}

const samplePosts: Post[] = [
  { id: 1, title: "12월 25일 수학 과외 대타 구해요", type: "사람 구해요", date: "방금 전", amount: "100,000원", location: "강남구", author: "김수학" },
  { id: 2, title: "3일만 과외 알바 하실 분?", type: "사람 구해요", date: "1시간 전", amount: "시급 2.5만", location: "서초구", author: "이영어" },
  { id: 3, title: "생동성 알바 구합니다", type: "사람 구해요", date: "3시간 전", amount: "300,000원", location: "종로구", author: "박병원" },
  { id: 4, title: "급하게 50만원 필요합니다", type: "돈 구해요", date: "방금 전", amount: "50만원", location: "서울 전체", author: "최급전" },
  { id: 5, title: "월세 부족분 빌려주실 분", type: "돈 구해요", date: "5시간 전", amount: "협의 가능", location: "관악구", author: "정월세" },
];

export default function Home() {
  const [currentType, setCurrentType] = useState<PostType>("사람 구해요");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const filteredPosts = samplePosts.filter((post) => post.type === currentType);

  return (
    <div className="min-h-screen bg-[#f9fafb]">
      {/* 헤더 */}
      <header className="fixed top-0 w-full z-50 glass-morphism">
        <div className="max-w-screen-md mx-auto px-5 h-16 flex justify-between items-center">
          <div className="text-2xl font-black text-gray-900 tracking-tighter cursor-pointer" style={{ fontFamily: 'Gungsuh, serif' }}>
            급전
          </div>
          <div className="flex gap-3">
            {!isLoggedIn ? (
              <>
                <button 
                  onClick={() => setIsLoggedIn(true)}
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition"
                >
                  로그인
                </button>
                <button className="px-4 py-2 text-sm font-bold bg-[#3182f6] text-white rounded-lg hover:bg-[#1b64da] transition shadow-sm">
                  회원가입
                </button>
              </>
            ) : (
              <button 
                onClick={() => setIsLoggedIn(false)}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition"
              >
                로그아웃
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 메인 타이틀 섹션 */}
      <div className="pt-32 pb-12 px-5 text-center bg-white border-b border-gray-100">
        <div className="max-w-screen-md mx-auto">
          <h1 
            className="text-6xl md:text-8xl font-black mb-4 text-[#191f28] leading-tight select-none"
            style={{ fontFamily: 'Gungsuh, serif' }}
          >
            급전
          </h1>
          <p 
            className="text-2xl md:text-3xl text-gray-600 font-medium mb-8"
            style={{ fontFamily: 'Gungsuh, serif' }}
          >
            일주일 이내 입금
          </p>
          <div className="w-16 h-1 bg-black mx-auto rounded-full opacity-10"></div>
        </div>
      </div>

      <div className="max-w-screen-md mx-auto px-5 py-8">
        {/* 스위치 & 글쓰기 버튼 */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="bg-gray-100 p-1 rounded-2xl flex w-full md:w-auto">
            <button
              onClick={() => setCurrentType("사람 구해요")}
              className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                currentType === "사람 구해요"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              사람 구해요 🙋‍♂️
            </button>
            <button
              onClick={() => setCurrentType("돈 구해요")}
              className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                currentType === "돈 구해요"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              돈 구해요 💸
            </button>
          </div>

          <Link 
            href="/write"
            className="w-full md:w-auto px-6 py-3 bg-[#191f28] text-white rounded-2xl hover:bg-black transition font-bold text-sm shadow-md flex items-center justify-center gap-2"
          >
            <span>✏️</span>
            <span>글쓰기</span>
          </Link>
        </div>

        {/* 게시글 리스트 */}
        <div className="space-y-4">
          {filteredPosts.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-3xl border border-gray-100 shadow-sm">
              <p className="text-gray-400 text-lg">아직 게시글이 없습니다.</p>
            </div>
          ) : (
            filteredPosts.map((post) => (
              <Link
                key={post.id}
                href={`/post/${post.id}`}
                className="block bg-white p-6 rounded-3xl border border-gray-100 shadow-sm card-hover group"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${
                      post.type === "사람 구해요" ? "bg-blue-50 text-blue-600" : "bg-red-50 text-red-600"
                    }`}>
                      {post.type}
                    </span>
                    <span className="text-xs text-gray-400 font-medium">{post.location}</span>
                  </div>
                  <span className="text-xs text-gray-400">{post.date}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#3182f6] transition-colors">
                  {post.title}
                </h3>
                <div className="flex justify-between items-end">
                  <span className="text-sm font-medium text-gray-500">{post.author}</span>
                  <span className="text-lg font-bold text-[#3182f6]">{post.amount}</span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
