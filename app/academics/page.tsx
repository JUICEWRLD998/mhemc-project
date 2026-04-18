import Hero from '@/components/hero';
import { academicPrograms } from '@/lib/constants';
import { BookOpen, Lightbulb, Users } from 'lucide-react';

export default function Academics() {
  return (
    <div>
      <Hero title="Academic Excellence" subtitle="Comprehensive programs designed for holistic development" />

      {/* Programs Overview */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {academicPrograms.map((program) => (
              <div key={program.id} className="border-l-4 border-blue-600 pl-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">{program.name}</h2>
                <p className="text-gray-600 text-lg mb-6">{program.description}</p>
                <div>
                  <p className="font-semibold text-gray-900 mb-3">Subjects Offered:</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {program.subjects.map((subject) => (
                      <div key={subject} className="bg-blue-50 p-4 rounded-lg">
                        <p className="text-gray-800 font-medium">{subject}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Teaching Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Lightbulb,
                title: 'Inquiry-Based Learning',
                description: 'Students develop critical thinking through exploration and discovery rather than passive learning.',
              },
              {
                icon: Users,
                title: 'Collaborative Learning',
                description: 'Emphasis on group projects and peer learning to develop communication and teamwork skills.',
              },
              {
                icon: BookOpen,
                title: 'Practical Application',
                description: 'Real-world examples and hands-on projects ensure knowledge is applicable beyond the classroom.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-white p-8 rounded-lg shadow-md">
                  <Icon className="w-12 h-12 text-blue-600 mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Extracurricular Activities */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Beyond the Classroom</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { category: 'Sports', activities: ['Cricket', 'Basketball', 'Tennis', 'Swimming', 'Athletics', 'Volleyball'] },
              { category: 'Arts', activities: ['Music', 'Dance', 'Drama', 'Painting', 'Sculpture', 'Film Making'] },
              { category: 'Clubs', activities: ['Robotics', 'Debating', 'Science Club', 'Environmental Club', 'Literary Club', 'Tech Club'] },
              { category: 'Community', activities: ['Service Projects', 'Social Work', 'Cultural Exchange', 'Leadership Programs', 'Mentoring', 'Events'] },
            ].map((item) => (
              <div key={item.category} className="bg-blue-50 p-8 rounded-lg">
                <h3 className="text-lg font-bold text-gray-900 mb-4">{item.category}</h3>
                <div className="grid grid-cols-2 gap-3">
                  {item.activities.map((activity) => (
                    <div key={activity} className="bg-white px-4 py-2 rounded border border-blue-200">
                      <p className="text-gray-700 text-sm">{activity}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
