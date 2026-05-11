import React from 'react';
import BilingualText from './BilingualText';

export interface PrincipleCardProps {
  title: string;
  points: { ar: string; fr: string }[];
}

const PrincipleCard: React.FC<PrincipleCardProps> = ({ title, points }) => (
  <div className="bg-gray-50 p-3 rounded border border-gray-200 print-border">
    <h4 className="font-bold text-slate-800 mb-2 text-[11px]">{title}</h4>
    <ul className="space-y-1">
      {points.map((point, idx) => (
        <li key={idx} className="text-[10px] text-gray-700">
          <BilingualText ar={point.ar} fr={point.fr} inline />
        </li>
      ))}
    </ul>
  </div>
);

export default PrincipleCard;

export const SafePrinciplesSection = () => (
  <section className="section mb-6">
    <h3 className="font-bold text-base text-slate-900 border-b border-gray-300 pb-2 mb-3">
      1. المبادئ الأساسية للشراكة الآمنة / Principes Fondamentaux d'une Partenariat Sûr
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <PrincipleCard
        title="الشفافية المسبقة / Transparence Préalable"
        points={[
          {ar: "توثيق كل مساهمة (وقت، مال، أصول) أسبوعياً", fr: "Documenter toute contribution (temps, argent, actifs) hebdomadairement"},
          {ar: "مشاركة التقويمات والمواعيد النهائية مسبقاً", fr: "Partager calendriers et échéances à l'avance"},
          {ar: "إخطار فوري عند أي تغيير في الأولويات", fr: "Notification immédiate en cas de changement de priorités"}
        ]}
      />
      <PrincipleCard
        title="تحديد الأدوار / Définition des Rôles"
        points={[
          {ar: "من يملك قرار المنتج؟ من يملك القرار التقني؟", fr: "Qui décide du produit ? Qui décide de la technique ?"},
          {ar: "ما هو 'التسليم' الأسبوعي المتوقع من كل طرف؟", fr: "Quel est le 'livrable' hebdomadaire attendu de chaque Partie ?"},
          {ar: "من يتواصل مع الجهات الخارجية ومتى؟", fr: "Qui communique avec les externes et quand ?"}
        ]}
      />
      <PrincipleCard
        title="حماية الملكية الفكرية / Protection de la PI"
        points={[
          {ar: "الكود → مستودع مشترك مع صلاحيات واضحة", fr: "Code → Dépôt partagé avec permissions claires"},
          {ar: "العلامة التجارية/النطاق → تسجيل باسم الكيان القانوني", fr: "Marque/Domaine → Enregistrement au nom de l'entité juridique"},
          {ar: "لا أصول فردية دون اتفاق كتابي", fr: "Aucun actif individuel sans accord écrit"}
        ]}
      />
      <PrincipleCard
        title="آلية حل النزاع / Mécanisme de Résolution"
        points={[
          {ar: "اجتماع أسبوعي 15 دقيقة (لا إلغاء)", fr: "Réunion hebdo 15 min (non annulable)"},
          {ar: "قاعدة 'لا لوم' في النقاشات", fr: "Règle 'pas de reproche' dans les discussions"},
          {ar: "وسيط محايد مُتفق عليه مسبقاً عند الجمود", fr: "Médiateur neutre pré-désigné en cas d'impasse"}
        ]}
      />
    </div>
  </section>
);