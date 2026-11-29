import React from 'react';
import Icon from '@/components/Icon';

const reasons = [
  {
    title: 'Proven Reputation for Excellence',
    text: 'The Psyche Consult Ghana Limited is recognized for delivering professional, reliable, and client-focused consulting services, earning the trust of individuals and organizations across various sectors.',
    icon: 'sparkles',
  },
  {
    title: 'Commitment to Integrity and Transparency',
    text: 'The company operates with the highest standards of ethics, transparency, and professionalism, ensuring clients receive accurate information and trustworthy guidance at every stage of their journey.',
    icon: 'lock',
  },
  {
    title: 'Personalized Client Solutions',
    text: "The Psyche Consult Ghana Limited adopts a tailored approach to service delivery, carefully assessing each client's unique needs and providing customized solutions that align with their goals and aspirations.",
    icon: 'target',
  },
  {
    title: 'Highly Experienced and Qualified Professionals',
    text: 'The company is supported by a team of knowledgeable experts with extensive experience in education consultancy, career development, counseling, training, and advisory services.',
    icon: 'cap',
  },
  {
    title: 'Comprehensive Guidance and Support',
    text: 'Clients benefit from end-to-end support, enabling them to make informed decisions, overcome challenges, and successfully navigate complex educational and professional processes.',
    icon: 'fileCheck',
  },
  {
    title: 'Focus on Capacity Building and Personal Development',
    text: 'Through mentorship, training programs, and professional development initiatives, the company equips clients with the knowledge, skills, and confidence required to excel in an increasingly competitive global environment.',
    icon: 'trending',
  },
  {
    title: 'Client-Centered Service Delivery',
    text: 'Every engagement is driven by a commitment to understanding client objectives, ensuring exceptional service, measurable outcomes, and a positive client experience.',
    icon: 'users',
  },
  {
    title: 'Long-Term Partnership Approach',
    text: 'The Psyche Consult Ghana Limited values lasting relationships and continues to provide ongoing support beyond the initial consultation, helping clients achieve sustainable success.',
    icon: 'calendar',
  },
  {
    title: 'Strong Track Record of Client Success',
    text: 'The company is dedicated to producing meaningful results by helping clients achieve their educational, professional, and personal development objectives.',
    icon: 'check',
  },
];

const closing = {
  title: 'Trusted Partner for Growth and Opportunity',
  text: 'By combining expertise, innovation, professionalism, and personalized service, Psyche Consult Ghana Limited serves as a dependable partner for individuals and organizations seeking growth, advancement, and long-term success.',
};

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-gray-50" aria-labelledby="why-heading">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 id="why-heading" className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Why Choose The Psyche Consult Ghana Limited</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">Professional, reliable and client-focused guidance, from your first consultation to lasting success.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <article
              key={r.title}
              className="relative rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="absolute right-7 top-6 select-none font-display text-5xl font-semibold text-indigo-100" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-900 text-gold-300" aria-hidden>
                <Icon name={r.icon} className="h-6 w-6" />
              </span>
              <h3 className="mb-3 text-xl font-bold leading-snug text-gray-900">{r.title}</h3>
              <p className="leading-relaxed text-gray-600">{r.text}</p>
            </article>
          ))}
        </div>

        <div className="relative mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-900 p-8 text-white shadow-xl sm:p-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5" aria-hidden />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">10 &middot; Our promise</p>
              <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{closing.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-indigo-100/90">{closing.text}</p>
            </div>
            <a
              href="/booking"
              className="inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-full bg-gold-400 px-8 py-4 font-bold text-indigo-900 shadow-lg shadow-gold-500/20 transition-all hover:bg-gold-300"
            >
              Book a Free Consultation
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
