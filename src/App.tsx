import React, { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ProgressProvider } from './context/ProgressContext';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { SkillsWorkspace } from './components/SkillsWorkspace';
import { VocabularyView } from './components/VocabularyView';
import { GrammarView } from './components/GrammarView';
import { MockTestsView } from './components/MockTestsView';
import { DashboardView } from './components/DashboardView';
import { Footer } from './components/Footer';
import { AppSection, SkillType } from './types/ielts';

function PlatformShell() {
  const [activeSection, setActiveSection] = useState<AppSection>('home');
  const [activeSkill, setActiveSkill] = useState<SkillType>('listening');
  const [targetItemId, setTargetItemId] = useState<string | undefined>(undefined);
  const [vocabSearch, setVocabSearch] = useState<string>('');

  const handleNavigate = (
    section: AppSection,
    options?: { skill?: SkillType; itemId?: string; searchVocab?: string }
  ) => {
    setActiveSection(section);
    if (options?.skill) {
      setActiveSkill(options.skill);
    }
    setTargetItemId(options?.itemId);
    if (options?.searchVocab !== undefined) {
      setVocabSearch(options.searchVocab);
    } else if (section !== 'vocabulary') {
      setVocabSearch('');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-150 dark:bg-[#090F1D] dark:text-slate-100">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeSection === 'home' && <HomePage onNavigate={handleNavigate} />}
            {activeSection === 'skills' && (
              <SkillsWorkspace
                activeSkill={activeSkill}
                onSelectSkill={(s) => {
                  setActiveSkill(s);
                  setTargetItemId(undefined);
                }}
                initialLessonId={targetItemId}
              />
            )}
            {activeSection === 'vocabulary' && <VocabularyView initialSearch={vocabSearch} />}
            {activeSection === 'grammar' && <GrammarView initialLessonId={targetItemId} />}
            {activeSection === 'mock-tests' && <MockTestsView initialTestId={targetItemId} />}
            {activeSection === 'dashboard' && <DashboardView onNavigate={handleNavigate} />}
          </motion.div>
        </AnimatePresence>
      </div>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ProgressProvider>
        <PlatformShell />
      </ProgressProvider>
    </MotionConfig>
  );
}
