import React from 'react';
import BilingualText from './BilingualText';

export interface AgreementClauseProps {
  title: string;
  contentAr: string;
  contentFr: string;
}

const AgreementClause: React.FC<AgreementClauseProps> = ({ title, contentAr, contentFr }) => (
  <div className="bg-white border border-gray-200 p-3 rounded print-border">
    <h4 className="font-bold text-slate-800 mb-2 text-[11px]">{title}</h4>
    <BilingualText ar={contentAr} fr={contentFr} />
  </div>
);

export default AgreementClause;

export const SafeAgreementSection = () => (
  <section className="section mb-6">
    <h3 className="font-bold text-base text-slate-900 border-b border-gray-300 pb-2 mb-3">
      4. ملحق اتفاقية الشريك المؤسس / Addendum d'Accord de Co-fondateur
    </h3>
    <p className="text-[11px] text-gray-600 mb-3 italic">
      <BilingualText
        ar="يُرفق هذا الملحق باتفاقية عدم الإفصاح الموقعة ويحدد الشروط التشغيلية للشراكة قبل التأسيس القانوني."
        fr="Cet addendum complète la NDA signée et définit les conditions opérationnelles du partenariat pré-incorporation."
      />
    </p>

    <div className="space-y-3 text-[11px]">
      <AgreementClause
        title="أ) المساهمات والتقييم / Contributions et Évaluation"
        contentAr="كل مساهمة (نقد، وقت، أصول) تُسجل أسبوعياً في جدول مشترك. يتم تقييم الساعات التقنية بسعر [___] درهم/ساعة لأغراض التوثيق فقط، دون إنشاء دين مستحق."
        contentFr="Toute contribution (argent, temps, actifs) est enregistrée hebdomadairement dans un tableau partagé. Les heures techniques sont valorisées à [___] MAD/heure à titre documentaire uniquement, sans créer de dette exigible."
      />
      <AgreementClause
        title="ب) اتخاذ القرار / Prise de Décision"
        contentAr="القرارات التقنية ← الطرف الثاني. القرارات التجارية/الخارجية ← الطرف الأول. القرارات الاستراتيجية الكبرى ← توافق كتابي من الطرفين."
        contentFr="Décisions techniques ← Deuxième Partie. Décisions commerciales/externes ← Première Partie. Décisions stratégiques majeures ← Accord écrit des deux Parties."
      />
      <AgreementClause
        title="ج) الخروج أو الإنهاء / Sortie ou Résiliation"
        contentAr="في حال رغبة أي طرف في الإنهاء: إشعار كتابي 14 يوماً • جرد الأصول • فصل الملكية الفكرية حسب مساهمة كل طرف • عدم منافسة لمدة 12 شهراً في نفس النطاق الجغرافي/التقني."
        contentFr="En cas de souhait de résiliation : notification écrite 14 jours • Inventaire des actifs • Séparation de la PI selon la contribution de chaque Partie • Non-concurrence 12 mois dans le même périmètre géographique/technique."
      />
      <AgreementClause
        title="د) حل النزاع / Résolution des Litiges"
        contentAr="أي نزاع يُحال أولاً إلى وساطة ودية مع [اسم الوسيط المتفق عليه]. عند الفشل خلال 15 يوماً، تُطبق بنود الاختصاص في اتفاقية عدم الإفصاح الأصلية."
        contentFr="Tout litige est d'abord soumis à une médiation amiable avec [nom du médiateur convenu]. En cas d'échec sous 15 jours, les clauses de juridiction de la NDA originale s'appliquent."
      />
    </div>
  </section>
);