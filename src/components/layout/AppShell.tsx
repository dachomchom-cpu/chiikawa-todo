"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGame } from "@/context/GameContext";
import { useAuth } from "@/context/AuthContext";
import { CHARACTERS } from "@/types/game";

const NAV_ITEMS = [
  { href: "/", label: "노동 일지", shortLabel: "일지", icon: "🌱" },
  { href: "/status", label: "캐릭터 상태", shortLabel: "상태", icon: "🐾" },
  { href: "/shop", label: "보수 상점", shortLabel: "상점", icon: "🍮" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { stats, characterId, supabaseConnected } = useGame();
  const { user, signOut } = useAuth();
  const currentCharacter = CHARACTERS[characterId];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[var(--background)] text-[var(--foreground)] overflow-x-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-[var(--surface-low)] border-r-2 border-[var(--ink-border)] p-5 justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b-2 border-[var(--outline-variant)]">
            <div className="w-11 h-11 rounded-xl bg-[var(--surface-bright)] flex items-center justify-center p-1 border-2 border-[var(--ink-border)] shadow-[0_2px_0_0_#3B2B23] shrink-0">
              <img
                src={currentCharacter.image}
                alt={currentCharacter.name}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h1 className="font-display font-bold text-lg tracking-tight leading-none">
                KUSA LABOR
              </h1>
              <p className="text-xs text-[var(--outline)] mt-1">{currentCharacter.name}의 노동 일지</p>
            </div>
          </div>

          <nav className="space-y-2">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all border-2 ${
                    active
                      ? "bg-[var(--primary)] text-white border-[var(--ink-border)] shadow-[0_2px_0_0_#3B2B23]"
                      : "bg-transparent border-transparent hover:bg-[var(--surface-container)] text-[var(--foreground)]"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3">
          <div className="kusa-card p-3.5 bg-[var(--surface-bright)]">
            <div className="text-xs text-[var(--outline)] font-medium">보유 보수</div>
            <div className="mt-1 flex items-center justify-between">
              <span className="font-mono font-bold text-xl text-[var(--secondary)]">
                🪙 {stats.coins}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--secondary-container)] border border-[var(--ink-border)] font-medium">
                {stats.weeding_rank}
              </span>
            </div>
          </div>
          <div className="text-[11px] text-[var(--outline)] flex items-center gap-1.5 px-1">
            <span
              className={`w-2 h-2 rounded-full ${
                supabaseConnected ? "bg-[var(--weeding)]" : "bg-[var(--secondary-container)] border border-[var(--ink-border)]"
              }`}
            />
            <span>{supabaseConnected ? "Supabase 연동됨" : "로컬 프리뷰 모드"}</span>
          </div>
          {user ? (
            <div className="kusa-card p-3 bg-[var(--surface-bright)] space-y-2">
              <div className="text-[11px] text-[var(--outline)] truncate" title={user.email ?? ""}>
                {user.email}
              </div>
              <button
                type="button"
                onClick={() => signOut()}
                className="w-full py-1.5 rounded-lg text-xs font-bold bg-[var(--surface-low)] border border-[var(--ink-border)] hover:bg-[var(--surface-container)] transition-colors cursor-pointer"
              >
                로그아웃
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="block w-full text-center py-2.5 rounded-xl text-xs font-bold bg-[var(--primary)] text-white border-2 border-[var(--ink-border)] shadow-[0_2px_0_0_#3B2B23] hover:opacity-95 transition-opacity"
            >
              로그인 / 회원가입
            </Link>
          )}
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden sticky top-0 z-20 bg-[var(--surface-low)]/95 backdrop-blur border-b-2 border-[var(--ink-border)] px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[var(--secondary-container)] flex items-center justify-center p-1 border-2 border-[var(--ink-border)] shadow-[0_2px_0_0_#3B2B23] shrink-0">
            <img
              src={currentCharacter.image}
              alt={currentCharacter.name}
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <span className="font-display font-extrabold text-base tracking-tight block leading-none">
              KUSA LABOR
            </span>
            <span className="text-[11px] font-bold text-[var(--primary)]">
              {currentCharacter.name}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono font-bold text-sm px-2.5 py-1 rounded-full bg-[var(--secondary-container)] border-2 border-[var(--ink-border)]">
            🪙 {stats.coins}
          </span>
          {user ? (
            <button
              type="button"
              onClick={() => signOut()}
              className="text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--surface-bright)] border-2 border-[var(--ink-border)] cursor-pointer"
            >
              로그아웃
            </button>
          ) : (
            <Link
              href="/login"
              className="text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--primary)] text-white border-2 border-[var(--ink-border)]"
            >
              로그인
            </Link>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 min-w-0 w-full md:pl-64 pb-24 md:pb-10">
        <div className="max-w-4xl mx-auto p-4 sm:p-6 md:p-8">{children}</div>
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-20 bg-[var(--surface-bright)] border-t-2 border-[var(--ink-border)] flex justify-around py-2 px-2">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl text-xs font-medium ${
                active
                  ? "bg-[var(--primary)] text-white border-2 border-[var(--ink-border)]"
                  : "text-[var(--outline)]"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.shortLabel}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
