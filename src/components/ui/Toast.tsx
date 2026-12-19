import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      className="fixed bottom-6 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-2 rounded-lg border border-white/15 bg-[#161619] px-4 py-2 text-xs text-zinc-100 shadow-lg"
      role="status"
      aria-live="polite"
    >
      <Check className="h-3.5 w-3.5 text-emerald-500" />
      <span>{message}</span>
    </div>
  );
}
