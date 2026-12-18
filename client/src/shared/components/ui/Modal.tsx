import React from 'react';
import { Drawer } from 'vaul';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

/**
 * Componente de Modal / Bottom Sheet baseado no Vaul.
 * Oferece manipulação nativa de gestos (drag to dismiss), suporte a scroll aninhado,
 * acessibilidade e transição responsiva.
 */
export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  return (
    <Drawer.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Drawer.Portal>
        {/* Overlay / Backdrop */}
        <Drawer.Overlay
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 transition-opacity"
          onClick={onClose}
        />

        {/* Content Container (Bottom Sheet no Mobile / Dialog Flutuante no Desktop) */}
        <Drawer.Content className="bg-surface border-t sm:border border-border rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col max-h-[85vh] sm:max-h-[90vh] fixed bottom-0 sm:bottom-auto sm:top-1/2 left-0 right-0 sm:left-auto sm:right-auto sm:-translate-y-1/2 z-50 max-w-lg w-full sm:mx-auto overflow-hidden outline-none transition-transform duration-300">
          {/* Drag Handle visual para gestos de puxar/fechar no Mobile */}
          <div className="w-12 h-1.5 bg-border/80 rounded-full mx-auto mt-3 mb-1 sm:hidden shrink-0 cursor-grab active:cursor-grabbing" />

          {/* Header do Modal / Drawer */}
          <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 sm:py-4 border-b border-border/80 bg-card/40 shrink-0">
            {title ? (
              <Drawer.Title className="text-base sm:text-lg font-bold text-text truncate">
                {title}
              </Drawer.Title>
            ) : (
              <Drawer.Title className="sr-only">Modal</Drawer.Title>
            )}

            <button
              onClick={onClose}
              type="button"
              className="p-1.5 rounded-lg text-text-secondary hover:text-text hover:bg-background transition-colors active:scale-95"
              aria-label="Fechar modal"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Corpo do Modal com suporte a Scroll Aninhado do Vaul */}
          <div className="p-5 sm:p-6 overflow-y-auto flex-1">{children}</div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
