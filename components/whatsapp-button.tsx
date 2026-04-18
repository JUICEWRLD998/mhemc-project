import { schoolData } from '@/lib/constants';

export default function WhatsAppButton() {
  const message = `Hello! I'm interested in learning more about ${schoolData.name}. Could you provide me with information about admissions?`;
  // WhatsApp icons created by Fathema Khanom - Flaticon
  // Source: https://www.flaticon.com/free-icons/whatsapp
  const whatsappLink = `https://wa.me/${schoolData.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 hover:opacity-80 shadow-lg transition-all duration-300 transform hover:scale-110"
      aria-label="Chat on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
        alt="WhatsApp"
        className="w-12 h-12 drop-shadow-lg"
      />
    </a>
  );
}
