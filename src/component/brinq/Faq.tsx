import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/component/ui/accordion";
import { Reveal } from "./Reveal";

const FAQS = [
  {
    q: "How quickly can you launch a project?",
    a: "Landing pages go live in 7–10 days, full websites in 3–4 weeks, and ad campaigns can start within 72 hours of onboarding.",
  },
  {
    q: "Do you work with small businesses?",
    a: "Yes. We run scaled-down engagements for early-stage brands and full growth retainers for established businesses.",
  },
  {
    q: "How is pricing structured?",
    a: "Websites and stores are fixed-scope projects. Marketing runs on a monthly retainer based on channels and ad spend — no lock-in beyond three months.",
  },
  {
    q: "What reporting do I get?",
    a: "A live dashboard plus a monthly report covering spend, leads, revenue and next-step recommendations.",
  },
  {
    q: "Do you handle creative and copy?",
    a: "Yes — ad creatives, landing page copy and content calendars are all produced in-house.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="section-y bg-surface">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">FAQ</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Questions, answered</h2>
        </Reveal>

        <Reveal delay={100} className="mt-10">
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={faq.q}
                value={`item-${i}`}
                className="rounded-2xl border border-border bg-card px-5 shadow-soft"
              >
                <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
