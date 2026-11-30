import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../utils/whatsapp';

export default function WhatsAppButton() {
  return <a className="floating-contact" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Chat with WINCO on WhatsApp" title="Chat on WhatsApp"><MessageCircle size={24} aria-hidden="true" /></a>;
}
