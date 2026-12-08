import Link from "next/link";
import { getSession } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { logoutAction } from "@/app/login/actions";

export async function AppHeader() {
  const session = await getSession();
  if (!session) return null;

  const supabase = getSupabaseServerClient();
  const { data: member } = await supabase
    .from("members")
    .select("name")
    .eq("id", session.memberId)
    .maybeSingle();

  return (
    <header className="bg-forest-700 text-forest-50">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-3 text-sm xl:px-8">
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <Link href="/" className="flex items-center gap-2 font-serif text-lg font-bold text-white">
            {/* 책갈피 모양 로고 */}
            <span aria-hidden="true" className="inline-block h-[18px] w-3 bg-brand [clip-path:polygon(0_0,100%_0,100%_100%,50%_76%,0_100%)]" />
            내담리
          </Link>
          <Link href="/" className="text-forest-100 hover:text-white">
            회차 목록
          </Link>
          <Link href="/me" className="text-forest-100 hover:text-white">
            내 글
          </Link>
          {session.role === "admin" && (
            <Link href="/admin/sessions" className="text-forest-100 hover:text-white">
              관리자
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-4">
          <span className="text-white">{member?.name ?? "알 수 없음"}님</span>
          <form action={logoutAction}>
            <button type="submit" className="text-forest-200 hover:text-white">
              로그아웃
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
