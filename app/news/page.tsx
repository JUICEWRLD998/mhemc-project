import Hero from '@/components/hero';
import { news } from '@/lib/constants';
import { Calendar } from 'lucide-react';

export default function News() {
  return (
    <div>
      <Hero title="News & Events" subtitle="Stay updated with the latest from MHEMC" />

      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((item) => (
              <article key={item.id} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="bg-gradient-to-br from-blue-400 to-blue-600 h-48 flex items-center justify-center p-4">
                  <p className="text-white text-center font-semibold text-lg">{item.title}</p>
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 text-gray-500 text-sm mb-3">
                    <Calendar size={16} />
                    <time>{item.date}</time>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.excerpt}</p>
                  <button className="text-blue-600 hover:text-blue-800 font-semibold text-sm mt-4">
                    Read More →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Upcoming Events</h2>
          <div className="space-y-4">
            {[
              { date: 'April 15', event: 'Annual Science Fair - Student showcases innovative projects', time: '9:00 AM - 5:00 PM' },
              { date: 'April 22', event: 'Parents-Teachers Conference - Discuss student progress', time: '10:00 AM - 3:00 PM' },
              { date: 'May 5', event: 'Sports Day - Inter-house competitions and matches', time: '8:00 AM - 4:00 PM' },
              { date: 'May 20', event: 'Cultural Festival - Celebrating diversity and traditions', time: '10:00 AM - 6:00 PM' },
              { date: 'June 10', event: 'Graduation Ceremony - Celebrating graduating students', time: '5:00 PM - 8:00 PM' },
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border-l-4 border-blue-600">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">{item.date}</p>
                    <h3 className="text-lg font-bold text-gray-900 mt-1">{item.event}</h3>
                  </div>
                  <span className="text-sm text-gray-500">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
