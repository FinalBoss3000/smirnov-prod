import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { useSite } from '@/lib/site-state';

/** Accessible modal (focus trap, Escape, focus return) styled for the site. */
export default function Sheet({ open, onOpenChange, title, children, footer, wide = false, side = 'center' }) {
  const { lang, t } = useSite();
  const position =
    side === 'start'
      ? 'inset-y-3 start-3 w-[calc(100vw-24px)] max-w-[420px] rounded-[var(--radius)]'
      : `left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100vw-24px)] ${wide ? 'max-w-[760px]' : 'max-w-[520px]'} max-h-[min(88vh,900px)] rounded-[var(--radius)]`;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          dir={lang === 'he' ? 'rtl' : 'ltr'}
          lang={lang}
          aria-describedby={undefined}
          className={`fixed z-[100] flex flex-col overflow-hidden border border-line bg-white text-ink shadow-lift focus:outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 ${position}`}
        >
          <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
            <Dialog.Title className="text-xl font-extrabold tracking-[-0.02em]">{title}</Dialog.Title>
            <Dialog.Close className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-paper" aria-label={t('סגירה', 'Close')}>
              <X className="h-5 w-5" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-5">{children}</div>
          {footer && <div className="border-t border-line px-6 py-4">{footer}</div>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
