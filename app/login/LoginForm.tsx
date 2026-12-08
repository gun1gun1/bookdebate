"use client";

import { useState, useTransition } from "react";
import { verifyPasswordAction, loginAction } from "./actions";

type Member = { id: string; name: string };
type Step = "password" | "name" | "pin";

export function LoginForm({ requirePin }: { requirePin: boolean }) {
  const [step, setStep] = useState<Step>("password");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [members, setMembers] = useState<Member[]>([]);
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const result = await verifyPasswordAction(password);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setMembers(result.members);
      setStep("name");
    });
  }

  function handleSelectMember(memberId: string) {
    setSelectedMemberId(memberId);
    setError(null);
    if (requirePin) {
      setStep("pin");
      return;
    }
    startTransition(async () => {
      const result = await loginAction(memberId);
      if (result && !result.ok) {
        setError(result.error);
      }
    });
  }

  function handlePinSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedMemberId) return;
    setError(null);
    startTransition(async () => {
      const result = await loginAction(selectedMemberId, pin);
      if (result && !result.ok) {
        setError(result.error);
      }
    });
  }

  return (
    <div className="paper-card w-full max-w-[420px] p-8">
      <h1 className="mb-6 flex items-center gap-2 font-serif text-2xl font-bold">
        <span aria-hidden="true" className="inline-block h-[22px] w-[15px] bg-brand [clip-path:polygon(0_0,100%_0,100%_100%,50%_76%,0_100%)]" />
        내담리
      </h1>

      {step === "password" && (
        <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm">
            공통 암호
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded border border-gray-300 px-3 py-2 pr-28"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded border border-gray-400 bg-white px-2 py-1 text-sm text-gray-800 hover:bg-gray-100"
              >
                {showPassword ? "암호 숨기기" : "암호 보기"}
              </button>
            </div>
          </label>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={isPending}
            className="rounded bg-forest-700 hover:bg-forest-800 px-4 py-2 text-white disabled:opacity-50"
          >
            다음
          </button>
        </form>
      )}

      {step === "name" && (
        <div className="flex flex-col gap-4">
          <p className="text-sm text-gray-600">이름을 선택해 주세요.</p>
          <div className="grid grid-cols-2 gap-3">
            {members.map((member) => (
              <button
                key={member.id}
                type="button"
                disabled={isPending}
                onClick={() => handleSelectMember(member.id)}
                className="rounded-md border border-gray-300 bg-white px-4 py-3 text-center hover:border-forest-700 hover:bg-forest-50 disabled:opacity-50"
              >
                {member.name}
              </button>
            ))}
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
        </div>
      )}

      {step === "pin" && (
        <form onSubmit={handlePinSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm">
            PIN 4자리
            <div className="relative">
              <input
                type={showPin ? "text" : "password"}
                inputMode="numeric"
                maxLength={4}
                autoFocus
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full rounded border border-gray-300 px-3 py-2 pr-28"
                required
              />
              <button
                type="button"
                onClick={() => setShowPin((v) => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded border border-gray-400 bg-white px-2 py-1 text-sm text-gray-800 hover:bg-gray-100"
              >
                {showPin ? "PIN 숨기기" : "PIN 보기"}
              </button>
            </div>
          </label>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={isPending}
            className="rounded bg-forest-700 hover:bg-forest-800 px-4 py-2 text-white disabled:opacity-50"
          >
            로그인
          </button>
        </form>
      )}
    </div>
  );
}
