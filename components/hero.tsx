import Link from 'next/link';
import { schoolData } from '@/lib/constants';

interface HeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  cta?: {
    label: string;
    href: string;
  };
}

export default function Hero({ title, subtitle, backgroundImage, cta }: HeroProps) {
  return (
    <section
      className="relative h-96 md:h-[500px] lg:h-[600px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600 to-blue-900"
      style={
        backgroundImage
          ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }
          : undefined
      }
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-balance">{title}</h1>
        {subtitle && <p className="text-xl sm:text-2xl text-blue-100 mb-8 text-balance">{subtitle}</p>}
        {cta && (
          <Link
            href={cta.href}
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            {cta.label}
          </Link>
        )}
      </div>
    </section>
  );
}
