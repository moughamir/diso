import React, { useRef } from 'react';
import { SafePrinciplesSection } from './components/PrincipleCard';
import { SafeChecklistSection } from './components/ChecklistItem';
import { SafeRecoverySection } from './components/SafeRecoverySection';
import { SafeAgreementSection } from './components/AgreementClause';
import { SafeContributionTemplateSection } from './components/SafeContributionTemplate';
import { SafeSignaturesSection } from './components/SafeSignatureBlock';
import BilingualText from './components/BilingualText';

export default function CoFounderSafeKit() {
  const printRef = useRef();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8 font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap');
        body { font-family: 'Inter', sans-serif; }
        [dir="rtl"] { font-family: 'Noto Sans Arabic', sans-serif; }
        @media print {
          @page { size: A4; margin: 10mm 12mm; }
          body { background: white !important; margin: 0; padding: 0; }
          .no-print { display: none !important; }
          .print-container { box-shadow: none !important; padding: 0 !important; max-width: 100% !important; background: white !important; }
          .section { page-break-inside: avoid; margin-bottom: 12px !important; }
          h3, h4 { page-break-after: avoid; }
          .print-border { border: 1px solid #999 !important; background: white !important; }
          .checklist-item { page-break-inside: avoid; }
        }
      `}</style>

      <button
        onClick={handlePrint}
        className="no-print fixed top-4 right-4 bg-slate-800 text-white px-5 py-2.5 rounded-lg shadow-lg hover:bg-slate-900 transition-all font-medium z-50 flex items-center gap-2 cursor-pointer text-xs"
      >
        🖨️ حفظ كـ PDF / Télécharger en PDF
      </button>

      <div ref={printRef} className="print-container max-w-4xl mx-auto bg-white shadow-xl p-8 md:p-10 text-[12px] leading-relaxed">

        <header className="text-center border-b-2 border-slate-800 pb-5 mb-6">
          <h1 className="text-xl font-bold text-slate-900 mb-1">
            دليل الشراكة الآمن للشركاء المؤسسين
          </h1>
          <h2 className="text-lg font-bold text-slate-800 mb-2">
            Guide de Sécurité pour Co-fondateurs
          </h2>
          <p className="text-slate-600 italic text-[10px]">
            استكمالاً لاتفاقية عدم الإفصاح الموقعة | En complément de la NDA signée
          </p>
          <p className="text-[10px] text-gray-500 mt-1">المشروع / Projet: Anaqio.com</p>
        </header>

        <SafePrinciplesSection />
        <SafeChecklistSection />
        <SafeRecoverySection />
        <SafeAgreementSection />
        <SafeContributionTemplateSection />
        <SafeSignaturesSection />

        <footer className="text-center text-[9px] text-gray-400 mt-6 border-t border-gray-200 pt-3 print:hidden">
          تم إنشاء هذا الدليل كإطار عملي للشراكة المبكرة. يُنصح باستشارة مستشار قانوني قبل التوقيع النهائي.
          <br/>
          Ce guide est un cadre pragmatique pour le partenariat précoce. Consultation d'un juriste recommandée avant signature définitive.
        </footer>
      </div>
    </div>
  );
}