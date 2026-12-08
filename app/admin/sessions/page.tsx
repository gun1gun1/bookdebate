import { getSupabaseServerClient } from "@/lib/supabase/server";
import { NewSessionForm } from "./NewSessionForm";
import { SessionRow } from "./SessionRow";

export const dynamic = "force-dynamic";

export default async function AdminSessionsPage() {
  const supabase = getSupabaseServerClient();

  const [{ data: sessions }, { data: books }, { data: members }, { data: templates }] =
    await Promise.all([
      supabase
        .from("sessions")
        .select(
          "id, meets_at, deadline_at, selector_member_id, host_member_id, status, book:books(title)"
        )
        .order("meets_at", { ascending: false }),
      supabase.from("books").select("id, title").order("title"),
      supabase.from("members").select("id, name").eq("is_active", true).order("name"),
      supabase.from("topic_templates").select("id, name").order("created_at"),
    ]);

  const memberOptions = (members ?? []).map((m) => ({ id: m.id, label: m.name }));
  const sessionOptions = (sessions ?? []).map((s) => ({
    id: s.id,
    label: `${s.book?.title ?? "?"} (${s.meets_at})`,
  }));

  return (
    <div className="max-w-4xl">
      <h1 className="mb-5 font-serif text-2xl font-bold">회차</h1>

      <div className="paper-card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 text-xs text-gray-500">
              <th className="px-4 py-2.5">책</th>
              <th className="px-4 py-2.5">모임일</th>
              <th className="px-4 py-2.5">상태</th>
              <th className="px-4 py-2.5">바로가기</th>
              <th className="px-4 py-2.5">동작</th>
            </tr>
          </thead>
          <tbody>
            {(sessions ?? []).map((session) => (
              <SessionRow
                key={session.id}
                session={{
                  id: session.id,
                  bookTitle: session.book?.title ?? "?",
                  meets_at: session.meets_at,
                  deadline_at: session.deadline_at,
                  selector_member_id: session.selector_member_id,
                  host_member_id: session.host_member_id,
                  status: session.status,
                }}
                members={memberOptions}
              />
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mb-3 mt-10 font-serif text-lg font-bold">새 회차</h2>
      <NewSessionForm
        books={(books ?? []).map((b) => ({ id: b.id, label: b.title }))}
        members={memberOptions}
        templates={(templates ?? []).map((t) => ({ id: t.id, label: t.name }))}
        sessions={sessionOptions}
      />
    </div>
  );
}
