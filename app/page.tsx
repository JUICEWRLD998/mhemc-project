import Link from 'next/link';
import Image from 'next/image';
import Hero from '@/components/hero';
import { schoolData, academicPrograms, news } from '@/lib/constants';
import { BookOpen, Users, Award, Globe } from 'lucide-react';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <Hero
        title={schoolData.name}
        subtitle={schoolData.tagline}
        backgroundImage="/hero-background.jpg"
        cta={{ label: 'Learn More', href: '/about' }}
      />

      {/* Quick Stats */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, label: 'Students', value: '2,500+' },
              { icon: BookOpen, label: 'Subjects', value: '25+' },
              { icon: Award, label: 'Awards', value: '50+' },
              { icon: Globe, label: 'Countries', value: '15+' },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="text-center">
                  <Icon className="w-8 h-8 mx-auto mb-3 text-blue-600" />
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-gray-600 mt-1">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Academic Programs */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">Our Academic Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {academicPrograms.map((program) => (
              <div key={program.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 h-32 flex items-center justify-center">
                  <BookOpen className="w-12 h-12 text-white" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{program.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{program.description}</p>
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Key Subjects:</p>
                    <div className="flex flex-wrap gap-1">
                      {program.subjects.slice(0, 3).map((subject) => (
                        <span key={subject} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                          {subject}
                        </span>
                      ))}
                      {program.subjects.length > 3 && (
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                          +{program.subjects.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                  <Link href="/academics" className="text-blue-600 hover:text-blue-800 font-semibold text-sm">
                    Learn More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">Latest News & Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {news.slice(0, 3).map((item) => (
              <div key={item.id} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="bg-gradient-to-br from-blue-400 to-blue-600 h-48 flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">{item.title}</span>
                </div>
                <div className="p-6">
                  <p className="text-gray-500 text-sm mb-2">{item.date}</p>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{item.excerpt}</p>
                  <Link href="/news" className="text-blue-600 hover:text-blue-800 font-semibold text-sm">
                    Read More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/news"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              View All News
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Join Us?</h2>
          <p className="text-lg text-blue-100 mb-8">
            {schoolData.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/admissions"
              className="inline-block bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Apply Now
            </Link>
            <Link
              href="/contact"
              className="inline-block bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
