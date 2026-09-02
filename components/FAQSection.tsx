import { ChevronDown, HelpCircle } from "lucide-react";
import { faqs } from "@/data/config";

export function FAQSection() {
  return (
    <section id="faq" className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-accent-strong" />
          <h2 className="font-display text-3xl font-semibold text-foreground">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-border bg-surface px-5 py-4 open:shadow-sm"
            >
              <summary className="flex items-center justify-between gap-4 font-medium text-foreground [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown className="h-4 w-4 shrink-0 text-foreground-subtle transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
