"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";

interface Comment {
  id: number;
  author: string;
  content: string;
  date: string;
  replies: Reply[];
}

interface Reply {
  id: number;
  author: string;
  content: string;
  date: string;
}

export default function PostDetail() {
  const params = useParams();
  const router = useRouter();
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(5);
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      author: "김수학",
      content: "관심있습니다! 연락 가능한가요?",
      date: "방금 전",
      replies: [
        {
          id: 1,
          author: "작성자",
          content: "쪽지 확인해주세요!",
          date: "방금 전",
        },
      ],
    },
    {
      id: 2,
      author: "이영어",
      content: "조건 어떻게 되나요?",
      date: "1시간 전",
      replies: [],
    },
  ]);
  const [newComment, setNewComment] = useState("");
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyContent, setReplyContent] = useState("");
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [messageContent, setMessageContent] = useState("");

  const handleLike = () => {
    if (liked) {
      setLikeCount(likeCount - 1);
    } else {
      setLikeCount(likeCount + 1);
    }
    setLiked(!liked);
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      setComments([
        ...comments,
        {
          id: comments.length + 1,
          author: "나",
          content: newComment,
          date: "방금 전",
          replies: [],
        },
      ]);
      setNewComment("");
    }
  };

  const handleAddReply = (commentId: number) => {
    if (replyContent.trim()) {
      setComments(
        comments.map((comment) =>
          comment.id === commentId
            ? {
                ...comment,
                replies: [
                  ...comment.replies,
                  {
                    id: comment.replies.length + 1,
                    author: "나",
                    content: replyContent,
                    date: "방금 전",
                  },
                ],
              }
            : comment
        )
      );
      setReplyContent("");
      setReplyingTo(null);
    }
  };

  const handleSendMessage = () => {
    if (messageContent.trim()) {
      alert("쪽지가 전송되었습니다!");
      setMessageContent("");
      setShowMessageModal(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f9fafb]">
      {/* 헤더 */}
      <header className="fixed top-0 w-full z-50 glass-morphism">
        <div className="max-w-screen-md mx-auto px-5 h-16 flex items-center">
          <button
            onClick={() => router.push("/")}
            className="text-gray-500 hover:text-gray-900 transition mr-4"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <span className="font-bold text-lg">상세보기</span>
        </div>
      </header>

      {/* 게시글 내용 */}
      <div className="pt-24 pb-12 px-5 max-w-screen-md mx-auto">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 mb-6">
          <div className="flex justify-between items-start mb-6">
            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold">
              사람 구해요
            </span>
            <span className="text-gray-400 text-xs">2025.12.19</span>
          </div>
          
          <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 leading-tight">
            12월 25일 수학 과외 대타 구해요
          </h1>
          
          <div className="flex items-center gap-3 mb-8 pb-8 border-b border-gray-50">
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-lg">
              👤
            </div>
            <div>
              <p className="font-bold text-sm text-gray-900">홍길동</p>
              <p className="text-xs text-gray-400">강남구 · 인증된 사용자</p>
            </div>
          </div>

          <div className="prose max-w-none mb-10 text-gray-700 leading-relaxed font-normal">
            <p className="whitespace-pre-wrap">
              안녕하세요. 급하게 12월 25일 오전 10시~12시 수학 과외 대타를 구합니다.
              
              📍 장소: 강남역 인근 카페
              🎓 대상: 고등학교 2학년 (문과)
              💰 시급: 5만원 (총 10만원 당일 지급)
              
              급하게 개인 일정이 생겨서 대타를 구합니다.
              자료는 다 준비되어 있어서 몸만 오시면 됩니다.
              관심있으신 분은 쪽지 주세요!
            </p>
          </div>

          {/* 액션 버튼 */}
          <div className="flex gap-3">
            <button
              onClick={handleLike}
              className={`flex-1 py-3 rounded-2xl font-bold transition flex items-center justify-center gap-2 ${
                liked
                  ? "bg-red-50 text-red-500 border border-red-100"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span>{liked ? '❤️' : '🤍'}</span> 
              <span>좋아요 {likeCount}</span>
            </button>
            <button
              onClick={() => setShowMessageModal(true)}
              className="flex-1 py-3 bg-[#3182f6] text-white rounded-2xl hover:bg-[#1b64da] transition font-bold shadow-md shadow-blue-500/20"
            >
              쪽지 보내기
            </button>
          </div>
        </div>

        {/* 댓글 섹션 */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8">
          <h2 className="text-lg font-bold mb-6">댓글 <span className="text-[#3182f6]">{comments.length}</span></h2>

          {/* 댓글 작성 */}
          <div className="mb-8 flex gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex-shrink-0"></div>
            <div className="flex-1">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="댓글을 남겨보세요."
                className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#3182f6] focus:outline-none resize-none text-sm transition-all"
                rows={2}
              />
              <div className="mt-2 flex justify-end">
                <button
                  onClick={handleAddComment}
                  className="px-4 py-2 bg-gray-900 text-white text-xs font-bold rounded-xl hover:bg-black transition"
                >
                  등록
                </button>
              </div>
            </div>
          </div>

          {/* 댓글 리스트 */}
          <div className="space-y-6">
            {comments.map((comment) => (
              <div key={comment.id} className="">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 text-xs">
                    {comment.author[0]}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-sm text-gray-900">{comment.author}</span>
                      <span className="text-gray-400 text-xs">{comment.date}</span>
                    </div>
                    <p className="text-gray-700 text-sm mb-2">{comment.content}</p>
                    <button
                      onClick={() => setReplyingTo(comment.id)}
                      className="text-gray-400 text-xs font-medium hover:text-gray-600"
                    >
                      답글 달기
                    </button>

                    {/* 답글 리스트 */}
                    {comment.replies.length > 0 && (
                      <div className="mt-3 space-y-3">
                        {comment.replies.map((reply) => (
                          <div key={reply.id} className="flex gap-3 bg-gray-50 p-3 rounded-xl">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-bold text-xs text-gray-900">
                                  {reply.author}
                                </span>
                                <span className="text-gray-400 text-[10px]">{reply.date}</span>
                              </div>
                              <p className="text-gray-700 text-xs">{reply.content}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* 답글 작성 폼 */}
                    {replyingTo === comment.id && (
                      <div className="mt-3 flex gap-2">
                        <input
                          type="text"
                          value={replyContent}
                          onChange={(e) => setReplyContent(e.target.value)}
                          placeholder="답글 입력..."
                          className="flex-1 px-3 py-2 bg-gray-50 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-[#3182f6]"
                          autoFocus
                        />
                        <button
                          onClick={() => handleAddReply(comment.id)}
                          className="px-3 py-2 bg-[#3182f6] text-white rounded-xl text-xs font-bold"
                        >
                          입력
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 쪽지 모달 */}
      {showMessageModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-sm transform transition-all scale-100">
            <h3 className="text-xl font-bold mb-1">쪽지 보내기</h3>
            <p className="text-gray-500 text-sm mb-4">홍길동님에게 메시지를 보냅니다.</p>
            <textarea
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
              placeholder="내용을 입력해주세요."
              className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#3182f6] focus:outline-none resize-none mb-4 text-sm"
              rows={5}
            />
            <div className="flex gap-2">
              <button
                onClick={() => setShowMessageModal(false)}
                className="flex-1 py-3 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition text-sm font-bold"
              >
                취소
              </button>
              <button
                onClick={handleSendMessage}
                className="flex-1 py-3 bg-[#3182f6] text-white rounded-xl hover:bg-[#1b64da] transition text-sm font-bold"
              >
                보내기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
