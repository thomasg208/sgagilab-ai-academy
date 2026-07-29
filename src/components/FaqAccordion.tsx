import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQItem } from '../types';

const faqItems: FAQItem[] = [
  {
    id: 'faq-0',
    question: 'Is S&G AI Academy a software platform or a consulting/training service?',
    answer: 'S&G AI Academy is primarily a turnkey White-Label Software-as-a-Service (SaaS) Platform. You license the software platform to launch your own branded academy under your domain (academy.yourcompany.com). All masterclasses, RAG sandboxes, curriculum tracks, and 90-day Senior AI Architect guidance are included onboarding services bundled directly with your software license.'
  },
  {
    id: 'faq-1',
    question: 'How is S&G AI Academy white-label platform customized to our proprietary tech stack?',
    answer: 'Before deployment, our Senior Architects perform an architecture audit of your enterprise data pipelines, ERPs, and cloud stack. All white-label curriculum labs and agent builds are executed directly against your sanitized internal data models.'
  },
  {
    id: 'faq-2',
    question: 'What data security, IP protection, and compliance guarantees do you provide?',
    answer: 'All white-label instances run within dedicated, isolated VPC environments with zero data retention SLAs. Built on SOC-2 Type II compliant cloud infrastructure, our engineering team partners directly with your compliance officers post-licensing to ensure your custom academy deployment achieves full SOC-2 Type II audit readiness.'
  },
  {
    id: 'faq-3',
    question: 'What is the required time commitment for executives versus technical teams?',
    answer: 'The Executive Track is structured for busy leaders: 3 hours per week across 4 weeks (focused on high-level masterclasses and strategic decision frameworks). The Technical Engineering Track spans 8 weeks with hands-on coding workshops and architect mentorship.'
  },
  {
    id: 'faq-4',
    question: 'How do you measure and audit financial ROI post-deployment?',
    answer: 'Every Founding Partner engagement includes custom telemetry dashboards tracking process execution speed, API efficiency, and direct FTE capacity recovery, providing your CFO with board-ready audit reports.'
  }
];

export const FaqAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggle = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 text-left">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Executive FAQ
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Addressing Governance & <span className="font-serif italic font-normal">Security Considerations</span>
          </h2>
          <p className="text-stone-600 dark:text-zinc-400 text-base md:text-lg">
            Clear answers for C-Suite executives, General Counsel, and Information Security leaders.
          </p>
        </div>

        <div className="space-y-4">
          {faqItems.map(item => {
            const isOpen = openId === item.id;
            return (
              <div 
                key={item.id}
                className="rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 overflow-hidden shadow-sm transition-all"
              >
                <button 
                  onClick={() => toggle(item.id)}
                  className="w-full p-6 text-left font-bold text-base md:text-lg flex items-center justify-between gap-4 text-stone-900 dark:text-white"
                >
                  <span>{item.question}</span>
                  <div className="w-8 h-8 rounded-full bg-stone-100 dark:bg-zinc-800 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-stone-600 dark:text-zinc-400 leading-relaxed border-t border-stone-100 dark:border-zinc-800/60 pt-4">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
