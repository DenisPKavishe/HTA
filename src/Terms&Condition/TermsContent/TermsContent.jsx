import React from 'react';
import TermsActions from '../TermsAction/TermsAction';
import CancellationPolicy from '../Cancellation/Cancellation';
import HealthRequirements from '../HealthRequirements/HealthRequirements';

export default function TermsContent() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <div className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 space-y-12">
        
        {/* Introduction */}
        <section>
          <h2 className="text-2xl font-bold flex items-center gap-3 text-slate-900 dark:text-white mb-4">
            <span className="material-symbols-outlined text-sky-400">gavel</span>
            Legal Agreement
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            Welcome to HedescoToursAgency. These Terms & Conditions govern your use of our services and your relationship with HedescoToursAgency ("we", "us", or "our"), a registered tour operator in Tanzania. By booking a safari, trek, or any travel service with us, you acknowledge that you have read, understood, and agreed to be bound by these terms.
          </p>
        </section>

        {/* Booking & Payments */}
        <section>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">1. Booking & Payments</h3>
          <div className="space-y-4 text-slate-600 dark:text-slate-400">
            <p>To secure your booking, a non-refundable deposit of 30% of the total tour cost is required at the time of reservation.</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>The remaining balance must be paid at least 60 days prior to the commencement of the tour.</li>
              <li>For bookings made within 60 days of departure, full payment is required immediately.</li>
              <li>Payments can be made via bank transfer or major credit cards (subject to a 3.5% processing fee).</li>
            </ul>
          </div>
        </section>

        {/* Cancellation Policy */}
        <CancellationPolicy />

        {/* Liability & Insurance */}
        <section>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">3. Liability & Insurance</h3>
          <div className="space-y-4 text-slate-600 dark:text-slate-400">
            <p>HedescoToursAgency acts as an agent for hotels, lodges, and transportation providers. While we take every precaution for your safety, we are not liable for any injury, damage, loss, or delay due to acts of God, war, or failure of third-party vendors.</p>
            <div className="flex items-start gap-3 bg-slate-100 dark:bg-slate-800 p-4 rounded-lg">
              <span className="material-symbols-outlined text-sky-400 mt-1">verified_user</span>
              <p className="text-sm font-medium">COMPULSORY: All clients MUST have comprehensive travel insurance covering medical expenses, emergency evacuation, and trip cancellation.</p>
            </div>
          </div>
        </section>

        {/* Health & Medical Requirements */}
        <HealthRequirements />

        {/* Intellectual Property */}
        <section>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">5. Intellectual Property</h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            All content on this website, including text, graphics, logos, and images, is the property of HedescoToursAgency and is protected by international copyright laws. You may not reproduce, distribute, or create derivative works without express written permission. 
            Furthermore, we reserve the right to use any photographs or videos taken during the tour for promotional purposes unless otherwise requested in writing prior to the trip.
          </p>
        </section>
      </div>

      {/* Footer Actions */}
      {/* <TermsActions /> */}
    </div>
  );
}