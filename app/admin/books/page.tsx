import { getSupabaseServerClient } from "@/lib/supabase/server";
import { createBookAction } from "./actions";
import { BookRow } from "./BookRow";

export const dynamic = "force-dynamic";

export default async function AdminBooksPage() {
  const supabase = getSupabaseServerClient();
  const { data: books } = await supabase
    .from("books")
    .select("id, title, author, cover_url, memo")
    .order("created_at", { ascending: false });

  return (
    <div className="max-w-3xl">
      <h1 className="mb-5 font-serif text-2xl font-bold">책</h1>

      <div className="paper-card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 text-xs text-gray-500">
              <th className="px-4 py-2.5">제목</th>
              <th className="px-4 py-2.5">저자</th>
              <th className="px-4 py-2.5">메모</th>
              <th className="px-4 py-2.5">동작</th>
            </tr>
          </thead>
          <tbody>
            {(books ?? []).map((book) => (
              <BookRow key={book.id} book={book} />
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 mb-3 font-serif text-lg font-bold">책 추가</h2>
      <form action={createBookAction} className="paper-card flex flex-wrap items-center gap-2 p-4">
        <input name="title" placeholder="제목" required className="rounded-md border border-gray-300 px-2.5 py-1.5" />
        <input name="author" placeholder="저자" className="rounded-md border border-gray-300 px-2.5 py-1.5" />
        <input name="cover_url" placeholder="표지 URL" className="rounded-md border border-gray-300 px-2.5 py-1.5" />
        <input name="memo" placeholder="메모" className="rounded-md border border-gray-300 px-2.5 py-1.5" />
        <button type="submit" className="rounded-md bg-forest-700 hover:bg-forest-800 px-3.5 py-1.5 text-white">
          추가
        </button>
      </form>
    </div>
  );
}
