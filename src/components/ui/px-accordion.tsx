// Pixel accordion (from 21st.dev), adapted to this site:
// - right-to-left: logical start/end classes instead of left/right
// - site palette: ink text, line borders, brand cyan for the minus sign and the dotted rail
// - Tailwind 3 and React 18 (inert as an attribute string)

import * as React from "react";

import { clamp, mixRgb, rgba } from "@/components/ui/px-accordion-utils/math";
import { prefersReducedMotion } from "@/components/ui/px-accordion-utils/motion";
import { usePixelCanvas } from "@/components/ui/px-accordion-utils/pixel-canvas";
import { useControllableState } from "@/components/ui/px-accordion-utils/use-controllable-state";
import { cn } from "@/lib/utils";

/** One section of the accordion. */
export interface PxAccordionItem {
  /** Identifies the item in `value`. Defaults to `title`. */
  value?: string;
  /** Header text. */
  title: string;
  /** Muted text at the end of the header. */
  summary?: string;
  /** Panel content. */
  content: React.ReactNode;
}

/** Props of `PxAccordion`. Other `div` props go to the root element. */
export interface PxAccordionProps
  extends Omit<React.ComponentProps<"div">, "children" | "defaultValue" | "onChange"> {
  /** The sections, top to bottom. */
  items: readonly PxAccordionItem[];
  /** Lets several items stay open; otherwise opening one closes the others. */
  multiple?: boolean;
  /** Controlled list of open items (their `value`, or `title`). Use with `onValueChange`. */
  value?: string[];
  /** Items open initially when uncontrolled. */
  defaultValue?: string[];
  /** Called with the open items whenever the user opens or closes one. */
  onValueChange?: (value: string[]) => void;
}

const NO_ITEMS: string[] = [];

/** Accordion whose pixel plus signs fold into minus signs while the panels open smoothly. */
export function PxAccordion({
  items,
  multiple = false,
  value: valueProp,
  defaultValue = NO_ITEMS,
  onValueChange,
  className,
  ...props
}: PxAccordionProps) {
  const baseId = React.useId();
  const [open, setOpen] = useControllableState({
    value: valueProp,
    defaultValue,
    onChange: onValueChange,
  });
  const headerRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const toggle = (itemValue: string) => {
    setOpen((current) => {
      if (current.includes(itemValue)) return current.filter((entry) => entry !== itemValue);
      return multiple ? [...current, itemValue] : [itemValue];
    });
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const target = headerTarget(event.key, index, items.length);
    if (target === null) return;
    event.preventDefault();
    headerRefs.current[target]?.focus();
  };

  return (
    <div data-slot="px-accordion" className={cn("block text-ink", className)} {...props}>
      {items.map((item, index) => {
        const itemValue = item.value ?? item.title;
        const isOpen = open.includes(itemValue);
        const headerId = `${baseId}-header-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div
            key={itemValue}
            data-state={isOpen ? "open" : "closed"}
            className="group border-b border-line first:border-t"
          >
            <h3 className="m-0">
              <button
                ref={(node) => {
                  headerRefs.current[index] = node;
                }}
                id={headerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex min-h-[44px] w-full cursor-pointer items-center gap-4 border-0 bg-transparent px-1 py-5 text-start text-[1.05rem] font-bold leading-snug outline-none transition-colors select-none hover:text-[#007f99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:text-[1.15rem]"
                onClick={() => toggle(itemValue)}
                onKeyDown={(event) => onKeyDown(event, index)}
              >
                <PlusMinus open={isOpen} />
                <span>{item.title}</span>
                {item.summary && (
                  <span className="ms-auto text-sm font-normal text-muted">{item.summary}</span>
                )}
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              // React 18 has no boolean `inert`; an empty string sets the attribute
              {...(isOpen ? {} : { inert: "" as unknown as boolean })}
              className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-[350ms] ease-[cubic-bezier(.2,.8,.2,1)] group-data-[state=open]:grid-rows-[1fr] motion-reduce:transition-none"
            >
              <div className="overflow-hidden">
                <div className="relative mb-5 ms-[0.55rem] -translate-y-1 ps-7 text-[1rem] leading-[1.7] text-muted opacity-0 transition-[opacity,transform] duration-300 ease-[ease] before:absolute before:bottom-1 before:start-0 before:top-1 before:w-[3px] before:bg-[length:4px_5px] before:bg-repeat-y before:bg-[image:radial-gradient(#00D9FF_1.3px,transparent_1.8px)] before:content-[''] group-data-[state=open]:translate-y-0 group-data-[state=open]:opacity-100 group-data-[state=open]:delay-[80ms] motion-reduce:transition-none">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** The header a key moves focus to: arrows step and wrap, Home and End jump to the ends. `null` for other keys. */
function headerTarget(key: string, index: number, count: number): number | null {
  if (count === 0) return null;
  if (key === "ArrowDown") return (index + 1) % count;
  if (key === "ArrowUp") return (index - 1 + count) % count;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  return null;
}

/** The pixel plus sign whose vertical bar folds away as the item opens, shifting from ink to the accent. */
function PlusMinus({ open }: { open: boolean }) {
  // an item that starts open shows the minus sign at once; only later changes animate
  const progress = React.useRef(open ? 1 : 0);
  const { ref, redraw } = usePixelCanvas(({ context, palette, delta, clear }) => {
    const target = open ? 1 : 0;
    progress.current = prefersReducedMotion()
      ? target
      : progress.current + clamp(target - progress.current, -delta * 5, delta * 5);
    const v = progress.current;
    clear();
    context.fillStyle = rgba(mixRgb(palette.foreground, palette.accent, v));
    for (let k = -2; k <= 2; k++) context.fillRect(5.5 + k * 2.6, 5.5, 2.4, 2.4);
    const s = 1 - v;
    for (let k = -2; k <= 2; k++) if (k) context.fillRect(5.5, 5.5 + k * 2.6 * s, 2.4, 2.4);
    return Math.abs(target - progress.current) > 0.001;
  });
  React.useEffect(redraw, [open, redraw]);
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      // the accent is a darker cyan so the minus sign keeps 3:1 contrast on white
      className="h-[18px] w-[18px] flex-none text-ink [--px-accent:#0094b3]"
    />
  );
}

export default PxAccordion;
