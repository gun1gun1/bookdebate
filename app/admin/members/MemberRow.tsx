"use client";

import { useState, useTransition } from "react";
import { updateMemberAction, setMemberActiveAction } from "./actions";
import type { MemberRole } from "@/lib/supabase/types";

type Member = {
  id: string;
  name: string;
  aliases: string[];
  role: MemberRole;
  is_active: boolean;
};

export function MemberRow({ member }: { member: Member }) {
  const [editing, setEditing] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (editing) {
    return (
      <tr className="border-b border-gray-100 last:border-0">
        <td colSpan={5} className="px-4 py-2.5">
          <form
            action={(formData) => {
              startTransition(async () => {
                await updateMemberAction(member.id, formData);
                setEditing(false);
              });
            }}
            className="flex flex-wrap items-center gap-2"
          >
            <input
              name="name"
              defaultValue={member.name}
              required
              className="rounded-md border border-gray-300 px-2.5 py-1.5"
            />
            <input
              name="aliases"
              defaultValue={member.aliases.join(", ")}
              placeholder="별칭(쉼표 구분)"
              className="rounded-md border border-gray-300 px-2.5 py-1.5"
            />
            <select
              name="role"
              defaultValue={member.role}
              className="rounded-md border border-gray-300 px-2.5 py-1.5"
            >
              <option value="member">member</option>
              <option value="admin">admin</option>
            </select>
            <button
              type="submit"
              disabled={isPending}
              className="rounded-md bg-forest-700 hover:bg-forest-800 px-3.5 py-1.5 text-white disabled:opacity-50"
            >
              저장
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="text-gray-500 hover:underline"
            >
              취소
            </button>
          </form>
        </td>
      </tr>
    );
  }

  return (
    <tr className="border-b border-gray-100 last:border-0">
      <td className="px-4 py-2.5">{member.name}</td>
      <td className="px-4 py-2.5 text-gray-600">{member.aliases.join(", ")}</td>
      <td className="px-4 py-2.5">{member.role}</td>
      <td className="px-4 py-2.5">{member.is_active ? "활성" : "비활성"}</td>
      <td className="flex gap-3 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="text-gray-700 hover:underline"
        >
          수정
        </button>
        <button
          type="button"
          disabled={isPending}
          onClick={() =>
            startTransition(() => setMemberActiveAction(member.id, !member.is_active))
          }
          className="text-gray-700 hover:underline disabled:opacity-50"
        >
          {member.is_active ? "비활성화" : "활성화"}
        </button>
      </td>
    </tr>
  );
}
