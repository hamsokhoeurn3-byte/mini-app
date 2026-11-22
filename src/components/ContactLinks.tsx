import { MessageCircle, Send, Phone, Mail } from 'lucide-react';
import { BRAND, whatsappLink } from '@/lib/brand';

export default function ContactLinks({ message }: { message?: string }) {
  const base = 'flex flex-col items-center gap-1.5 py-3 rounded-2xl text-white text-xs font-semibold active:scale-95 transition-transform';
  return (
    <div className="grid grid-cols-4 gap-2">
      <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className={`${base} bg-[#25D366]`}>
        <MessageCircle className="w-5 h-5" /> WhatsApp
      </a>
      <a href={BRAND.telegram} target="_blank" rel="noreferrer" className={`${base} bg-[#229ED9]`}>
        <Send className="w-5 h-5" /> Telegram
      </a>
      <a href={BRAND.phoneTel} className={`${base} bg-secondary-700`}>
        <Phone className="w-5 h-5" /> Call
      </a>
      <a href={`mailto:${BRAND.email}`} className={`${base} bg-ink-700`}>
        <Mail className="w-5 h-5" /> Email
      </a>
    </div>
  );
}
