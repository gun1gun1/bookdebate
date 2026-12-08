"use client";

import { useState, useTransition } from "react";
import { updateTopicAction, deleteTopicAction } from "./actions";
import { DeleteButton } from "@/components/DeleteButton";
import { KIND_HINTS } from "./kindHints";
import { KIND_LABEL } from "@/lib/topics";
import type { TopicKind } from "@/lib/supabase/types";

type Option = { id: string; label: string };

type Topic = {
  id: string;
  order_no: number;
  kind: TopicKind;
  title: string;
  body: string | null;
  assigned_member_id: string | null;
  has_rating: boolean;
  choice_options: string[];
};

export function TopicRow({
  sessionId,
  topic,
  members,
}: {
  sessionId: string;
  topic: Topic;
  members: Option[];
}) {
  const [editing, setEditing] = useState(false);
  const [kind, setKind] = useState<TopicKind>(topic.kind);
  const [isPending, startTransition] = useTransition();

  if (editing) {
    return (
      <li className="paper-card p-4">
        <form
          action={(formData) => {
            startTransition(async () => {
              await updateTopicAction(sessionId, topic.id, formData);
              setEditing(false);
            });
          }}
          className="flex flex-wrap items-center gap-2"
        >
          <input type="number" name="order_no" defaultValue={topic.order_no} className="w-16 rounded-md border border-gray-300 px-2.5 py-1.5" />
          <select
            name="kind"
            value={kind}
            onChange={(e) => setKind(e.target.value as TopicKind)}
            className="rounded-md border border-gray-300 px-2.5 py-1.5"
          >
            <option value="free">free</option>
            <option value="excerpt">excerpt</option>
            <option value="difficult">difficult</option>
            <option value="choice">choice</option>
            <option value="appendix">appendix</option>
          </select>
          <input name="title" defaultValue={topic.title} required className="min-w-[220px] flex-1 rounded-md border border-gray-300 px-2.5 py-1.5" />
          <input name="body" defaultValue={topic.body ?? ""} placeholder="안내문" className="min-w-[180px] flex-1 rounded-md border border-gray-300 px-2.5 py-1.5" />
          <select name="assigned_member_id" defaultValue={topic.assigned_member_id ?? ""} className="rounded-md border border-gray-300 px-2.5 py-1.5">
            <option value="">담당자 없음</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
          <label className="flex items-center gap-1 text-sm">
            <input type="checkbox" name="has_rating" defaultChecked={topic.has_rating} />
            별점
          </label>
          {kind === "choice" && (
            <input
              name="choice_options"
              defaultValue={topic.choice_options?.join(",") || "찬성,반대,모르겠다"}
              placeholder="선택지(쉼표 구분)"
              className="min-w-[160px] rounded-md border border-gray-300 px-2.5 py-1.5"
            />
          )}
          <button type="submit" disabled={isPending} className="rounded-md bg-forest-700 hover:bg-forest-800 px-3.5 py-1.5 text-white disabled:opacity-50">
            저장
          </button>
          <button type="button" onClick={() => setEditing(false)} className="text-gray-500 hover:underline">
            취소
          </button>
          <p className="w-full text-xs text-gray-400">{KIND_HINTS[kind]}</p>
        </form>
      </li>
    );
  }

  return (
    <li className="paper-card flex items-center justify-between gap-3 px-4 py-3">
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <span className="w-5 text-right tabular-nums text-gray-400">{topic.order_no}</span>
        <span className="rounded border border-forest-700 px-1.5 py-0.5 text-xs text-forest-700">
          {KIND_LABEL[topic.kind]}
        </span>
        <span className="font-serif">{topic.title}</span>
        {topic.has_rating && <span className="text-xs text-brass">별점</span>}
      </div>
      <div className="flex gap-3">
        <button type="button" onClick={() => setEditing(true)} className="text-gray-700 hover:underline">
          수정
        </button>
        <DeleteButton action={() => deleteTopicAction(sessionId, topic.id)} />
      </div>
    </li>
  );
}
