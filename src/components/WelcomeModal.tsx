import { Sparkles, HeartHandshake, CheckCircle2, ArrowRight } from 'lucide-react';

interface WelcomeModalProps {
  onClose: () => void;
}

export default function WelcomeModal({ onClose }: WelcomeModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-ink-950/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl text-center border border-ink-100">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-lg shadow-primary-500/30">
          <HeartHandshake className="h-8 w-8" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5 text-accent-500 animate-pulse" />
          Warm Greetings
        </div>

        <h2 className="font-display text-2xl font-bold text-ink-900 mb-2">
          Welcome to TOS Travel!
        </h2>

        <p className="text-sm text-ink-600 leading-relaxed mb-5">
          A warm welcome to our app service! We are delighted to serve you with curated Siem Reap tours, comfortable stays, and reliable local transport.
        </p>

        <div className="bg-ink-50 rounded-2xl p-3.5 mb-5 text-left space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-ink-700">
            <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0" />
            <span>Curated Siem Reap tours & experiences</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-ink-700">
            <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0" />
            <span>Boutique stays & comfortable hotels</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-ink-700">
            <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0" />
            <span>24/7 trusted local team & transport</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm shadow-md active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <span>Explore TOS Travel</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
