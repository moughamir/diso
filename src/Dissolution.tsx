import React from 'react';
import DissolutionHeader from './components/DissolutionHeader';
import DissolutionFooter from './components/DissolutionFooter';
import PartiesSection from './components/PartiesSection';
import PreambleSection from './components/PreambleSection';
import PreMortemSection from './components/PreMortemSection';
import AssetSeparationSection from './components/AssetSeparationSection';
import PostMortemSection from './components/PostMortemSection';
import SignaturesSection from './components/SignaturesSection';

const DissolutionAgreement = () => {
  const currentDate = new Date().toLocaleDateString('fr-FR');

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 font-sans print:bg-white print:py-0 print:px-8">
      <div className="max-w-5xl mx-auto bg-white shadow-lg print:shadow-none rounded-lg overflow-hidden">

        <DissolutionHeader
          projectTitleAr="ملحق إنهاء الشراكة وفصل الأصول"
          projectTitleFr="Addendum de Dissolution et Séparation des Actifs"
          projectName="مشروع Anaqio.com / Projet Anaqio.com"
        />

        <main className="p-8 text-sm leading-relaxed print:text-sm print:leading-snug">
          <PartiesSection />
          <PreambleSection />
          <PreMortemSection />
          <AssetSeparationSection />
          <PostMortemSection />
          <SignaturesSection />
        </main>

        <DissolutionFooter currentDate={currentDate} />
      </div>
    </div>
  );
};

export default DissolutionAgreement;