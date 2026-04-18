import Hero from '@/components/hero';
import { aboutSection } from '@/lib/constants';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div>
      <Hero title="About MHEMC" subtitle="Committed to Excellence Since 2005" />

      <section className="bg-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {aboutSection.mission}
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {aboutSection.vision}
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {aboutSection.values.map((value) => (
                <div key={value.title} className="flex space-x-4">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Journey</h2>
          <div className="space-y-8">
            {[
              { year: '2005', milestone: 'Founded with 150 students and vision for excellence' },
              { year: '2010', milestone: 'Expanded to include middle school and modern facilities' },
              { year: '2015', milestone: 'Achieved international accreditation and opened high school' },
              { year: '2020', milestone: 'Launched digital learning platform and hybrid education model' },
              { year: '2024', milestone: 'Currently serving 2,500+ students across all levels' },
            ].map((item) => (
              <div key={item.year} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-blue-600 rounded-full mt-2"></div>
                  <div className="w-0.5 h-24 bg-blue-200"></div>
                </div>
                <div>
                  <p className="text-xl font-bold text-blue-600 mb-1">{item.year}</p>
                  <p className="text-gray-600">{item.milestone}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Expert Faculty', description: 'Highly qualified teachers with advanced degrees and years of experience' },
              { title: 'Modern Facilities', description: 'State-of-the-art classrooms, labs, and sports facilities' },
              { title: 'Holistic Development', description: 'Focus on academics, arts, sports, and character building' },
              { title: 'Technology Integration', description: 'Digital learning tools and modern educational technology' },
              { title: 'Global Perspective', description: 'International curriculum and cultural exchange programs' },
              { title: 'Personalized Attention', description: 'Small class sizes ensuring individual student focus' },
            ].map((item) => (
              <div key={item.title} className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
