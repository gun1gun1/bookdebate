"use client";

import { useState, useTransition } from "react";
import { updateBookAction, deleteBookAction } from "./actions";
import { DeleteButton } from "@/components/DeleteButton";

type Book = {
  id: string;
  title: string;
  author: string | null;
  cover_url: string | null;
  memo: string | null;
};

export function BookRow({ book }: { book: Book }) {
  const [editing, setEditing] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (editing) {
    return (
      <tr className="border-b border-gray-100 last:border-0">
        <td colSpan={4} className="px-4 py-2.5">
          <form
            action={(formData) => {
              startTransition(async () => {
                await updateBookAction(book.id, formData);
                setEditing(false);
              });
            }}
            className="flex flex-wrap items-center gap-2"
          >
            <input name="title" defaultValue={book.title} required className="rounded-md border border-gray-300 px-2.5 py-1.5" />
            <input name="author" defaultValue={book.author ?? ""} placeholder="저자" className="rounded-md border border-gray-300 px-2.5 py-1.5" />
            <input name="cover_url" defaultValue={book.cover_url ?? ""} placeholder="표지 URL" className="rounded-md border border-gray-300 px-2.5 py-1.5" />
            <input name="memo" defaultValue={book.memo ?? ""} placeholder="메모" className="rounded-md border border-gray-300 px-2.5 py-1.5" />
            <button type="submit" disabled={isPending} className="rounded-md bg-forest-700 hover:bg-forest-800 px-3.5 py-1.5 text-white disabled:opacity-50">
              저장
            </button>
            <button type="button" onClick={() => setEditing(false)} className="text-gray-500 hover:underline">
              취소
            </button>
          </form>
        </td>
      </tr>
    );
  }

  return (
    <tr className="border-b border-gray-100 last:border-0">
      <td className="px-4 py-2.5">{book.title}</td>
      <td className="px-4 py-2.5 text-gray-600">{book.author}</td>
      <td className="px-4 py-2.5 text-gray-600">{book.memo}</td>
      <td className="flex gap-3 px-4 py-2.5">
        <button type="button" onClick={() => setEditing(true)} className="text-gray-700 hover:underline">
          수정
        </button>
        <DeleteButton action={() => deleteBookAction(book.id)} />
      </td>
    </tr>
  );
}
