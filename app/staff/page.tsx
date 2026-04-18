import Hero from '@/components/hero';
import { staffMembers } from '@/lib/constants';
import { Users } from 'lucide-react';

export default function Staff() {
  return (
    <div>
      <Hero title="Our Staff" subtitle="Meet the dedicated educators shaping tomorrow's leaders" />

      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Experienced & Dedicated Educators</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Our faculty comprises highly qualified professionals committed to nurturing academic excellence and holistic development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {staffMembers.map((member) => (
              <div
                key={member.id}
                className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Avatar Placeholder */}
                <div className="bg-gradient-to-br from-blue-400 to-blue-600 h-64 flex items-center justify-center">
                  <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center border-4 border-white">
                    <Users className="w-16 h-16 text-white" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                  <p className="text-blue-600 font-semibold text-sm mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Development */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Commitment to Excellence</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Continuous Learning',
                description: 'Regular professional development workshops and training to stay updated with latest teaching methodologies.',
              },
              {
                title: 'Research & Innovation',
                description: 'Encouraged to participate in educational research and implement innovative teaching techniques.',
              },
              {
                title: 'Mentorship Programs',
                description: 'Experienced educators mentor new faculty ensuring knowledge transfer and professional growth.',
              },
              {
                title: 'Student-Centric Approach',
                description: 'Focus on understanding individual student needs and tailoring education for personalized learning.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white p-8 rounded-lg">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
