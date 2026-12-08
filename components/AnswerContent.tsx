import type { TopicKind } from "@/lib/supabase/types";
import { isAnswerComplete } from "@/lib/topics";

type ReplyItem = { id: string; body: string; member: { name: string } | null };

type Answer = {
  body: string | null;
  quote_text: string | null;
  quote_reason: string | null;
  title: string | null;
  replies?: ReplyItem[];
} | null;

function isEmptyAnswer(kind: TopicKind, answer: Answer): boolean {
  if (!answer) return true;
  // appendix는 "미작성" 개념이 없다(lib/topics.ts) — 행이 존재하면 곧 글이
  // 있다는 뜻이므로 별도로 취급한다.
  if (kind === "appendix") return false;
  return !isAnswerComplete(kind, {
    body: answer.body,
    quote_text: answer.quote_text,
  });
}

// 5kind 답변을 읽기 전용으로 렌더링하는 presentational 컴포넌트(입력 폼 없음).
// TopicPanel(남의 카드), /me가 공유한다. 표현은 app/s/[id]의 각 View가 쓰는
// 것과 동일하게 맞춘다 — 여기서 새로 디자인하지 않는다.
export function AnswerContent({ kind, answer }: { kind: TopicKind; answer: Answer }) {
  if (isEmptyAnswer(kind, answer)) {
    return <p className="text-sm text-gray-400">아직 쓰지 않았어요</p>;
  }

  if (kind === "excerpt" || kind === "difficult") {
    return (
      <div className="max-w-[68ch]">
        <blockquote className="quote-mark font-serif text-[18px] leading-[1.8] whitespace-pre-wrap text-gray-900">
          {answer!.quote_text}
        </blockquote>
        {answer!.quote_reason && (
          <div className="mt-3">
            <p className="text-xs font-medium text-gray-500">
              {kind === "difficult" ? "저는 이리 생각했는데…" : "고른 이유"}
            </p>
            <p className="whitespace-pre-wrap text-[16px] leading-[1.7] text-gray-700">
              {answer!.quote_reason}
            </p>
          </div>
        )}
        {kind === "difficult" && answer!.replies && answer!.replies.length > 0 && (
          <div className="mt-4 flex flex-col gap-1 border-t border-dashed border-gray-200 pt-3">
            <p className="text-xs text-gray-400">같이 생각해 보니</p>
            {answer!.replies.map((reply) => (
              <div key={reply.id} className="text-sm">
                <span className="font-semibold">{reply.member?.name}: </span>
                <span className="whitespace-pre-wrap">{reply.body}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (kind === "appendix") {
    return (
      <div className="max-w-[68ch]">
        {answer!.title && <p className="font-serif text-lg font-bold">{answer!.title}</p>}
        <p className="mt-1 whitespace-pre-wrap text-[16px] leading-[1.7]">{answer!.body}</p>
      </div>
    );
  }

  return (
    <p className="max-w-[68ch] whitespace-pre-wrap text-[16px] leading-[1.7]">{answer!.body}</p>
  );
}
