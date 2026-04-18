'use client';

import { useState } from 'react';
import Hero from '@/components/hero';
import { gallery } from '@/lib/constants';
import { Image as ImageIcon } from 'lucide-react';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState(0);

  return (
    <div>
      <Hero title="Gallery" subtitle="Visual moments from MHEMC" />

      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {gallery.categories.map((category, index) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(index)}
                className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                  selectedCategory === index
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.categories[selectedCategory].images.map((image, index) => (
              <div
                key={index}
                className="bg-gray-200 h-64 rounded-lg overflow-hidden hover:shadow-lg transition-shadow flex items-center justify-center group cursor-pointer"
              >
                {/* Image Placeholder */}
                <div className="w-full h-full bg-gradient-to-br from-blue-300 to-blue-600 flex items-center justify-center relative overflow-hidden">
                  <ImageIcon className="w-12 h-12 text-white/50" />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <p className="text-white font-semibold text-center">{image.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Capturing Memories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Photos', value: '2000+' },
              { label: 'Events', value: '150+' },
              { label: 'Categories', value: '15+' },
              { label: 'Years', value: '20+' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white p-6 rounded-lg text-center">
                <p className="text-2xl font-bold text-blue-600">{stat.value}</p>
                <p className="text-gray-600 text-sm mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="bg-blue-600 text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Experience Our Campus</h2>
          <p className="text-lg text-blue-100 mb-8">
            Take a virtual tour of our modern facilities and beautiful campus.
          </p>
          <button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-3 rounded-lg transition-colors">
            Start Virtual Tour
          </button>
        </div>
      </section>
    </div>
  );
}
