import React, { useState } from 'react';

const faqs = [
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard), bank wire transfers, and PayPal. For local bookings, we also accept mobile money payments via M-Pesa.'
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'Free cancellation up to 45 days before the tour start date. Between 45-15 days, a 20% fee applies. Within 14 days, cancellations are non-refundable due to pre-paid lodge and park bookings.'
  },
  {
    question: 'Are tips for guides included?',
    answer: 'Tips are not included in the package price. We recommend approximately $20-30 per day per group for your safari guide, and scaled rates for Kilimanjaro porters and guides.'
  },
  {
    question: 'Do you offer discounts for groups?',
    answer: 'Yes, we offer group discounts for parties of 4 or more. Contact us directly for a custom quote for large groups or corporate retreats.'
  }
];

export default function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="mt-24 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Pricing FAQ</h2>
        <p className="text-slate-500 dark:text-slate-400">
          Everything you need to know about payments and booking.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div 
            key={index}
            className="p-6 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer"
            onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
          >
            <h4 className="font-bold mb-2 flex items-center justify-between">
              {faq.question}
              <span className={`material-symbols-outlined text-primary transition-transform ${
                openIndex === index ? 'rotate-180' : ''
              }`}>
                expand_more
              </span>
            </h4>
            {openIndex === index && (
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}