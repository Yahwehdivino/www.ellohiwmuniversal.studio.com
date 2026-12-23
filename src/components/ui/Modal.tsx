import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

export function Modal({
  open,
  onClose,
  title,
  children,
  maxWidthClass = 'max-w-xl',
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041330]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
    >
      <div
        className={`w-full ${maxWidthClass} rounded-xl surface-card-gold shadow-xl overflow-hidden max-h-[90vh] flex flex-col`}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#061A40]/12 dark:border-[#C9CCD0]/14">
          <h2
            id="modal-heading"
            className="font-display text-lg font-semibold text-[#061A40] dark:text-[#F7F4E8]"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar / Close"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#536480] dark:text-[#C9CCD0] hover:bg-[#061A40]/8 dark:hover:bg-white/10 transition-corporate cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
