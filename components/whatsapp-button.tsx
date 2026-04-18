import { schoolData } from '@/lib/constants';

export default function WhatsAppButton() {
  const message = `Hello! I'm interested in learning more about ${schoolData.name}. Could you provide me with information about admissions?`;
  const whatsappLink = `https://wa.me/${schoolData.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all duration-300 transform hover:scale-110"
      aria-label="Chat on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <svg
        className="w-6 h-6"
        fill="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.255.949c-1.305.564-2.487 1.413-3.369 2.414-.881.998-1.538 2.162-1.856 3.355-.318 1.192-.366 2.351-.135 3.477.231 1.126.744 2.17 1.433 3.06 1.4 1.78 3.58 2.87 6.159 2.87.904 0 1.761-.152 2.54-.437l.127-.043 3.21.84-.87-3.035.05-.08a9.716 9.716 0 001.641-5.09c0-2.65-.675-5.159-1.971-7.346-.655-.987-1.518-1.84-2.557-2.516-1.04-.676-2.23-1.145-3.392-1.425-1.163-.279-2.364-.338-3.527-.165z" />
      </svg>
    </a>
  );
}
