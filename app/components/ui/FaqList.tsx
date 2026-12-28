import { Stagger, StaggerItem } from '../motion/Stagger';

export interface FaqItem {
  question: string;
  answer: string;
}

/** Numbered accordion on hairline rules. Answers are in the server HTML, as FAQPage markup requires. */
export function FaqList({ items, className = '' }: { items: readonly FaqItem[]; className?: string }) {
  return (
    <Stagger as="ol" step={0.06} className={`border-b border-white/10 lg:ml-auto lg:max-w-4xl ${className}`}>
      {items.map((item, i) => (
        <StaggerItem as="li" key={item.question} className="border-t border-white/10">
          <details className="group">
            <summary className="faq-summary">
              <span className="faq-number">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-sm font-bold tracking-wide text-white md:text-lg">{item.question}</h3>
              <span className="faq-marker" aria-hidden="true">
                +
              </span>
            </summary>
            <div className="pb-7 pl-[2.5rem] pr-12 md:pl-[3.5rem]">
              <p className="faq-answer">{item.answer}</p>
            </div>
          </details>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
