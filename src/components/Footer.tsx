import React from 'react';
import { AppSection, SkillType } from '../types/ielts';

interface FooterProps {
  onNavigate: (section: AppSection, options?: { skill?: SkillType }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0F172A]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <span className="font-display text-lg font-bold text-[#0F2347] dark:text-white">
            BandCraft
          </span>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            IELTS Academic &amp; General Training Practice Platform · All practice band scores are unofficial estimates.
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600 dark:text-slate-300">
          <button
            type="button"
            onClick={() => onNavigate('skills', { skill: 'listening' })}
            className="hover:text-[#0F2347] cursor-pointer dark:hover:text-white"
          >
            Listening
          </button>
          <button
            type="button"
            onClick={() => onNavigate('skills', { skill: 'reading' })}
            className="hover:text-[#0F2347] cursor-pointer dark:hover:text-white"
          >
            Reading
          </button>
          <button
            type="button"
            onClick={() => onNavigate('skills', { skill: 'writing' })}
            className="hover:text-[#0F2347] cursor-pointer dark:hover:text-white"
          >
            Writing
          </button>
          <button
            type="button"
            onClick={() => onNavigate('skills', { skill: 'speaking' })}
            className="hover:text-[#0F2347] cursor-pointer dark:hover:text-white"
          >
            Speaking
          </button>
          <button
            type="button"
            onClick={() => onNavigate('vocabulary')}
            className="hover:text-[#0F2347] cursor-pointer dark:hover:text-white"
          >
            Vocabulary
          </button>
          <button
            type="button"
            onClick={() => onNavigate('grammar')}
            className="hover:text-[#0F2347] cursor-pointer dark:hover:text-white"
          >
            Grammar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('mock-tests')}
            className="hover:text-[#0F2347] cursor-pointer dark:hover:text-white"
          >
            Mock Tests
          </button>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="hover:text-[#0F2347] cursor-pointer dark:hover:text-white"
          >
            Dashboard
          </button>
        </nav>
      </div>
    </footer>
  );
}
