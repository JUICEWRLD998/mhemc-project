import Hero from '@/components/hero';
import { admissionsInfo } from '@/lib/constants';
import Link from 'next/link';
import { CheckCircle2, FileText, Users, ClipboardCheck, DollarSign } from 'lucide-react';

export default function Admissions() {
  return (
    <div>
      <Hero title="Admissions" subtitle="Join the MHEMC family" />

      {/* Age Requirements */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Age Requirements</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { level: 'Primary School', requirement: admissionsInfo.ageRequirements.primary },
              { level: 'Middle School', requirement: admissionsInfo.ageRequirements.middle },
              { level: 'High School', requirement: admissionsInfo.ageRequirements.high },
            ].map((item) => (
              <div key={item.level} className="bg-blue-50 p-8 rounded-lg text-center">
                <p className="text-lg font-bold text-gray-900 mb-2">{item.level}</p>
                <p className="text-gray-600">{item.requirement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Admission Process</h2>
          <div className="space-y-6">
            {admissionsInfo.process.map((item) => (
              <div key={item.step} className="bg-white p-8 rounded-lg shadow-md flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-600 text-white text-lg font-bold">
                    {item.step}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                  <p className="text-gray-600 mt-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Required Documents</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Birth Certificate',
              'Previous School Transcripts',
              'Parent/Guardian ID Proof',
              'Passport Size Photographs',
              'Medical Records',
              'Character Certificate',
              'Transfer Certificate',
              'Admission Form (completed)',
            ].map((doc) => (
              <div key={doc} className="flex items-center space-x-3 bg-blue-50 p-4 rounded">
                <FileText className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <span className="text-gray-700">{doc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Fee Structure</h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-md overflow-hidden">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Level</th>
                  <th className="px-6 py-4 text-left font-semibold">Annual Fee</th>
                  <th className="px-6 py-4 text-left font-semibold">Monthly Fee</th>
                </tr>
              </thead>
              <tbody>
                {admissionsInfo.fees.map((fee, index) => (
                  <tr key={fee.level} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 text-gray-900 font-medium">{fee.level}</td>
                    <td className="px-6 py-4 text-gray-600">{fee.annual}</td>
                    <td className="px-6 py-4 text-gray-600">{fee.monthly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-600 mt-4">
            * Fees are exclusive of additional charges for activities, uniforms, and transportation. Scholarships are available for meritorious students.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Ready to Apply?</h2>
          <p className="text-lg text-blue-100 mb-8">
            Take the first step towards a brighter future. We look forward to meeting you!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://example.com/apply"
              className="inline-block bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Apply Online
            </a>
            <Link
              href="/contact"
              className="inline-block bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Ask Questions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
