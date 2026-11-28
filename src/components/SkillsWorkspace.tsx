import React from 'react';
import { BookOpen, Headphones, Mic, PenTool } from 'lucide-react';
import { SkillType } from '../types/ielts';
import { ListeningView } from './ListeningView';
import { ReadingView } from './ReadingView';
import { WritingView } from './WritingView';
import { SpeakingView } from './SpeakingView';

interface SkillsWorkspaceProps {
  activeSkill: SkillType;
  onSelectSkill: (skill: SkillType) => void;
  initialLessonId?: string;
}

export function SkillsWorkspace({
  activeSkill,
  onSelectSkill,
  initialLessonId,
}: SkillsWorkspaceProps) {
  const tabs: { id: SkillType; label: string; icon: React.ReactNode }[] = [
    { id: 'listening', label: 'Listening', icon: <Headphones className="h-4 w-4" /> },
    { id: 'reading', label: 'Reading', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'writing', label: 'Writing', icon: <PenTool className="h-4 w-4" /> },
    { id: 'speaking', label: 'Speaking', icon: <Mic className="h-4 w-4" /> },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
            36 Interactive IELTS Practice Modules
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#0F2347] dark:text-white">
            IELTS Skills Practice
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="IELTS Skill Sections"
          className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-[#151E32]"
        >
          {tabs.map((tab) => {
            const selected = activeSkill === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onSelectSkill(tab.id)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  selected
                    ? 'bg-white text-[#0F2347] shadow-xs dark:bg-[#7C3AED] dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        {activeSkill === 'listening' && <ListeningView initialLessonId={initialLessonId} />}
        {activeSkill === 'reading' && <ReadingView initialLessonId={initialLessonId} />}
        {activeSkill === 'writing' && <WritingView initialLessonId={initialLessonId} />}
        {activeSkill === 'speaking' && <SpeakingView initialLessonId={initialLessonId} />}
      </div>
    </main>
  );
}
