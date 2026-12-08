import { getSupabaseServerClient } from "@/lib/supabase/server";
import { createMemberAction } from "./actions";
import { MemberRow } from "./MemberRow";

export const dynamic = "force-dynamic";

export default async function AdminMembersPage() {
  const supabase = getSupabaseServerClient();
  const { data: members } = await supabase
    .from("members")
    .select("id, name, aliases, role, is_active")
    .order("name");

  return (
    <div className="max-w-3xl">
      <h1 className="mb-5 font-serif text-2xl font-bold">회원</h1>

      <div className="paper-card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 text-xs text-gray-500">
              <th className="px-4 py-2.5">이름</th>
              <th className="px-4 py-2.5">별칭</th>
              <th className="px-4 py-2.5">역할</th>
              <th className="px-4 py-2.5">상태</th>
              <th className="px-4 py-2.5">동작</th>
            </tr>
          </thead>
          <tbody>
            {(members ?? []).map((member) => (
              <MemberRow key={member.id} member={member} />
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 mb-3 font-serif text-lg font-bold">회원 추가</h2>
      <form action={createMemberAction} className="paper-card flex flex-wrap items-center gap-2 p-4">
        <input
          name="name"
          placeholder="이름"
          required
          className="rounded-md border border-gray-300 px-2.5 py-1.5"
        />
        <input
          name="aliases"
          placeholder="별칭(쉼표 구분, 예: 선, 선희)"
          className="rounded-md border border-gray-300 px-2.5 py-1.5"
        />
        <select name="role" defaultValue="member" className="rounded-md border border-gray-300 px-2.5 py-1.5">
          <option value="member">member</option>
          <option value="admin">admin</option>
        </select>
        <button type="submit" className="rounded-md bg-forest-700 hover:bg-forest-800 px-3.5 py-1.5 text-white">
          추가
        </button>
      </form>
    </div>
  );
}
