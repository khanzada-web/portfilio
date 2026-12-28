import { SectionGlow } from '../ui/SectionGlow';
import { EditorialHeadline } from '../ui/EditorialHeadline';
import { FaqList, type FaqItem } from '../ui/FaqList';

interface FAQProps {
  items: readonly FaqItem[];
}

/**
 * Visible FAQ content required by Google for FAQ rich results.
 * Schema-only FAQs without matching on-page content are ignored / risk manual action.
 * @see https://developers.google.com/search/docs/appearance/structured-data/faqpage
 */
export function FAQ({ items }: FAQProps) {
  return (
    <section
      id="faq"
      className="font-orbitron relative overflow-clip border-t border-white/10 bg-ink px-[var(--page-pad)] py-28 text-white md:py-40"
      aria-labelledby="faq-heading"
    >
      <SectionGlow className="left-1/2 top-1/3 h-[500px] w-[600px] -translate-x-1/2" />

      <div className="relative z-10">
        <EditorialHeadline
          index="07"
          eyebrow="FAQ"
          id="faq-heading"
          solid="Frequently asked"
          accent="Questions"
        >
          <p>
            Common questions about working with Mussawar Hayat as a full-stack and Web3 developer.
          </p>
        </EditorialHeadline>

        <FaqList items={items} className="mt-16 md:mt-24" />
      </div>
    </section>
  );
}
