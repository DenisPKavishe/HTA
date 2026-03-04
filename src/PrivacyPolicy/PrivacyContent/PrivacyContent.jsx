import React from 'react';
import { Link } from 'react-router-dom';
import InformationCollection from '../InfoCollection/InfoCollection';
import UseOfInformation from '../UseOfInformation/UseOfInfo';
import DataSharing from '../DataSharing/DataSharing';
import DataSecurity from '../DataSecurity/DataSecurity';
import UserRights from '../UserRights/UserRights';

export default function PrivacyContent() {
  return (
    <section className="max-w-4xl mx-auto px-4 py-16 sm:py-24">
      {/* Breadcrumb Navigation */}
      <div className="flex flex-wrap gap-2 mb-12 items-center text-sm text-slate-500 dark:text-slate-400 font-medium">
        <Link to="/" className="hover:text-sky-400 transition-colors">Home</Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="text-sky-400">Privacy Policy</span>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-12">
        {/* 1. Information Collection */}
        <InformationCollection />

        {/* 2. Use of Information */}
        <UseOfInformation />

        {/* 3. Data Sharing */}
        <DataSharing />

        {/* 4. Data Security */}
        <DataSecurity />

        {/* 6. User Rights */}
        <UserRights />
      </div>
    </section>
  );
}