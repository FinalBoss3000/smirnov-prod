// FAQ chat accordion (from 21st.dev), adapted to this site:
// - colours use the site's palette (brand cyan, ink, paper, line) instead of shadcn theme tokens
// - right-to-left: the question sits at the start edge, the answer bubble is indented from it
// - a closed answer is hidden from screen readers and the keyboard while it animates shut

import * as React from "react";
import { motion } from "framer-motion";
import * as Accordion from "@radix-ui/react-accordion";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  icon?: string;
  /** Which side of the question bubble the small icon sits on. */
  iconPosition?: "start" | "end";
}

interface FaqAccordionProps {
  data: FAQItem[];
  className?: string;
  /** Small line above the questions, like a chat's day stamp. Leave empty to hide. */
  timestamp?: string;
  questionClassName?: string;
  answerClassName?: string;
}

export function FaqAccordion({
  data,
  className,
  timestamp = "",
  questionClassName,
  answerClassName,
}: FaqAccordionProps) {
  const [openItem, setOpenItem] = React.useState<string | null>(null);

  return (
    <div className={cn("p-4", className)}>
      {timestamp && <div className="mb-4 text-sm text-muted">{timestamp}</div>}

      <Accordion.Root
        type="single"
        collapsible
        value={openItem || ""}
        onValueChange={(value) => setOpenItem(value)}
      >
        {data.map((item) => {
          const open = openItem === item.id.toString();
          return (
            <Accordion.Item value={item.id.toString()} key={item.id} className="mb-3">
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-start gap-x-4 rounded-2xl text-start">
                  <div
                    className={cn(
                      "relative flex items-center rounded-2xl border px-4 py-3 text-[1.05rem] font-bold leading-snug transition-colors",
                      open
                        ? "border-brand bg-[#d9f8ff] text-ink"
                        : "border-line bg-white text-ink group-hover:border-brand",
                      questionClassName
                    )}
                  >
                    {item.icon && (
                      <span
                        aria-hidden="true"
                        className={cn("absolute -top-3", item.iconPosition === "end" ? "end-0" : "start-0")}
                        style={{ transform: item.iconPosition === "end" ? "rotate(-7deg)" : "rotate(4deg)" }}
                      >
                        {item.icon}
                      </span>
                    )}
                    <span>{item.question}</span>
                  </div>

                  <span className={cn("shrink-0 text-muted transition-colors", open && "text-ink")} aria-hidden="true">
                    {open ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content asChild forceMount>
                <motion.div
                  initial="collapsed"
                  animate={open ? "open" : "collapsed"}
                  variants={{
                    open: { opacity: 1, height: "auto" },
                    collapsed: { opacity: 0, height: 0 },
                  }}
                  transition={{ duration: 0.4 }}
                  className="overflow-hidden"
                  // Radix sets `hidden` on a closed item, which would cut the closing animation;
                  // keep it laid out and hide it from assistive tech instead.
                  style={{ display: "block" }}
                  aria-hidden={!open}
                  inert={!open ? ("" as unknown as boolean) : undefined}
                >
                  <div className="ms-7 mt-2 md:ms-16">
                    <div
                      className={cn(
                        "relative max-w-[34rem] rounded-2xl rounded-ss-md bg-brand px-4 py-3 text-[1.02rem] leading-relaxed text-black",
                        answerClassName
                      )}
                    >
                      {item.answer}
                    </div>
                  </div>
                </motion.div>
              </Accordion.Content>
            </Accordion.Item>
          );
        })}
      </Accordion.Root>
    </div>
  );
}

export default FaqAccordion;
