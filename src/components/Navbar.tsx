import React, { useMemo, useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { AppSection, SkillType } from '../types/ielts';
import { listeningLessons } from '../data/listeningData';
import { readingLessons } from '../data/readingData';
import { writingLessons } from '../data/writingData';
import { speakingLessons } from '../data/speakingData';
import { grammarLessons } from '../data/grammarData';
import { vocabularyBank } from '../data/vocabularyData';
import { mockTests } from '../data/mockTestsData';

interface NavbarProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection, options?: { skill?: SkillType; itemId?: string; searchVocab?: string }) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const { theme, toggleTheme } = useProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];

    const results: {
      id: string;
      title: string;
      meta: string;
      action: () => void;
    }[] = [];

    listeningLessons.forEach((l) => {
      if (l.title.toLowerCase().includes(q) || l.context.toLowerCase().includes(q)) {
        results.push({
          id: l.id,
          title: l.title,
          meta: `Listening · ${l.level}`,
          action: () => onNavigate('skills', { skill: 'listening', itemId: l.id }),
        });
      }
    });

    readingLessons.forEach((r) => {
      if (r.title.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)) {
        results.push({
          id: r.id,
          title: r.title,
          meta: `Reading · ${r.trackType}`,
          action: () => onNavigate('skills', { skill: 'reading', itemId: r.id }),
        });
      }
    });

    writingLessons.forEach((w) => {
      if (w.title.toLowerCase().includes(q) || w.category.toLowerCase().includes(q)) {
        results.push({
          id: w.id,
          title: w.title,
          meta: `Writing ${w.taskType} · ${w.trackType}`,
          action: () => onNavigate('skills', { skill: 'writing', itemId: w.id }),
        });
      }
    });

    speakingLessons.forEach((s) => {
      if (s.title.toLowerCase().includes(q) || s.topic.toLowerCase().includes(q)) {
        results.push({
          id: s.id,
          title: s.title,
          meta: `Speaking · ${s.topic}`,
          action: () => onNavigate('skills', { skill: 'speaking', itemId: s.id }),
        });
      }
    });

    grammarLessons.forEach((g) => {
      if (g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)) {
        results.push({
          id: g.id,
          title: g.title,
          meta: `Grammar · ${g.category}`,
          action: () => onNavigate('grammar', { itemId: g.id }),
        });
      }
    });

    mockTests.forEach((m) => {
      if (m.title.toLowerCase().includes(q) || m.trackType.toLowerCase().includes(q)) {
        results.push({
          id: m.id,
          title: m.title,
          meta: `Mock Test · ${m.trackType}`,
          action: () => onNavigate('mock-tests', { itemId: m.id }),
        });
      }
    });

    vocabularyBank
      .filter((v) => v.word.toLowerCase().includes(q) || v.topic.toLowerCase().includes(q))
      .slice(0, 6)
      .forEach((v) => {
        results.push({
          id: v.id,
          title: `${v.word} (${v.pos})`,
          meta: `Vocabulary · ${v.topic}`,
          action: () => onNavigate('vocabulary', { searchVocab: v.word }),
        });
      });

    return results.slice(0, 10);
  }, [query, onNavigate]);

  const navItems: { id: AppSection; label: string }[] = [
    { id: 'skills', label: 'Skills' },
    { id: 'vocabulary', label: 'Vocabulary' },
    { id: 'grammar', label: 'Grammar' },
    { id: 'mock-tests', label: 'Mock Tests' },
    { id: 'dashboard', label: 'Dashboard' },
  ];

  const handleNavClick = (section: AppSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-[#0F172A]/95">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand wordmark only */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="font-display text-xl font-bold tracking-tight text-[#0F2347] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED] dark:text-white"
          >
            BandCraft
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED] ${
                    isActive
                      ? 'text-[#0F2347] dark:text-white'
                      : 'text-slate-600 hover:text-[#0F2347] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-[#7C3AED] dark:bg-[#A78BFA]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action on desktop + menu trigger on mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('mock-tests', { itemId: 'mock-1' })}
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0F2347] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]"
            >
              Take a Free Test
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-[#0F172A]">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium cursor-pointer ${
                    activeSection === item.id
                      ? 'bg-[#EDE9FE] text-[#0F2347] dark:bg-[#7C3AED]/20 dark:text-white'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  onNavigate('mock-tests', { itemId: 'mock-1' });
                  setMobileMenuOpen(false);
                }}
                className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#0F2347] px-4 py-2 text-sm font-semibold text-white cursor-pointer dark:bg-[#7C3AED]"
              >
                Take a Free Test
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Non-sticky Workspace Utility Bar: Global Search + Light/Dark Theme Switcher */}
      <div className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#151E32]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="relative flex-1 min-w-[220px] max-w-lg">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              placeholder="Search lessons, 720+ vocabulary words, grammar, mock tests..."
              aria-label="Global platform search"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-500 focus:border-[#7C3AED] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-[#A78BFA]"
            />

            {searchFocused && query.trim().length >= 2 && (
              <div className="absolute left-0 right-0 top-10 z-50 max-h-80 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-[#151E32]">
                {searchResults.length === 0 ? (
                  <p className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">
                    No matching lessons or words found for &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                    {searchResults.map((res) => (
                      <li key={res.id}>
                        <button
                          type="button"
                          onMouseDown={() => {
                            res.action();
                            setQuery('');
                            setSearchFocused(false);
                          }}
                          className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-slate-50 cursor-pointer dark:hover:bg-slate-800/70"
                        >
                          <span className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                            {res.title}
                          </span>
                          <span className="shrink-0 text-[11px] text-slate-500 dark:text-slate-400">
                            {res.meta}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-slate-500 sm:inline dark:text-slate-400">
              IELTS Academic &amp; General Training · Target Band 7.0–9.0
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED] dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#0F2347]" />
                  <span>Dark Mode</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span>Light Mode</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
