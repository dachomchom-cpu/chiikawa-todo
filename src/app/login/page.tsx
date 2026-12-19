"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { user, signIn, signUp } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  useEffect(() => {
    if (user) {
      router.replace("/");
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return;

    setSubmitting(true);
    setFeedback(null);

    const result =
      mode === "signin"
        ? await signIn(email.trim(), password)
        : await signUp(email.trim(), password);

    setFeedback(result);
    setSubmitting(false);

    if (result.ok && mode === "signin") {
      router.push("/");
    }
  };

  return (
    <div className="max-w-md mx-auto py-8 px-4">
      <div className="kusa-card p-6 bg-[var(--surface-bright)] space-y-6">
        <div className="text-center space-y-1.5">
          <div className="text-3xl">🌱</div>
          <h2 className="font-display font-bold text-2xl tracking-tight">
            {mode === "signin" ? "노동 일지 로그인" : "신입 노동자 등록"}
          </h2>
          <p className="text-sm text-[var(--outline)]">
            {mode === "signin"
              ? "이메일과 비밀번호로 오늘의 노동을 이어가세요."
              : "이메일과 비밀번호로 새 계정을 만드세요."}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[var(--surface-low)] border-2 border-[var(--ink-border)]">
          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setFeedback(null);
            }}
            className={`py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${
              mode === "signin"
                ? "bg-[var(--primary)] text-white shadow-[0_2px_0_0_#3B2B23]"
                : "text-[var(--outline)] hover:text-[var(--foreground)]"
            }`}
          >
            로그인
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setFeedback(null);
            }}
            className={`py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${
              mode === "signup"
                ? "bg-[var(--primary)] text-white shadow-[0_2px_0_0_#3B2B23]"
                : "text-[var(--outline)] hover:text-[var(--foreground)]"
            }`}
          >
            회원가입
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-xs font-bold text-[var(--foreground)]">
              이메일
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="chiikawa@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-low)] border-2 border-[var(--ink-border)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="block text-xs font-bold text-[var(--foreground)]">
              비밀번호
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="6자 이상 입력"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-low)] border-2 border-[var(--ink-border)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            />
          </div>

          {feedback && (
            <div
              className={`p-3 rounded-xl border-2 text-xs font-medium ${
                feedback.ok
                  ? "bg-[var(--weeding)]/15 border-[var(--weeding)] text-[var(--foreground)]"
                  : "bg-red-50 border-red-400 text-red-700"
              }`}
            >
              {feedback.message}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-[var(--primary)] text-white font-bold text-sm border-2 border-[var(--ink-border)] shadow-[0_3px_0_0_#3B2B23] active:translate-y-0.5 active:shadow-none transition-all disabled:opacity-60 cursor-pointer"
          >
            {submitting
              ? "처리 중..."
              : mode === "signin"
                ? "로그인하기"
                : "회원가입하기"}
          </button>
        </form>
      </div>
    </div>
  );
}
