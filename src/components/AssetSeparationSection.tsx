import React from 'react';
import Section from './Section';
import AssetSection from './AssetSection';
import BilingualText from './BilingualText';

const AssetSeparationSection = () => (
  <Section titleAr="المرحلة الثانية: الإنهاء وفصل الملكية الفكرية" titleFr="Phase 2 : Mortem et Séparation IP" number="4">
    <AssetSection
      type="amber"
      titleAr="أ) أصول الطرف الأول (السيدة أمل)"
      titleFr="Actifs de la Première Partie"
      assets={[
        { ar: "العلامة التجارية ANAQIO (تحت اسمها)", fr: "La marque ANAQIO (en son nom)" },
        { ar: "اسم النطاق / Domain Name", fr: "Nom de domaine associé au Projet" },
      ]}
      disclaimerAr="تحتفظ السيدة أمل بالملكية الكاملة لهذه الأصول. يتنازل السيد محمد عن أي مطالبة بها."
      disclaimerFr="Mme AIT OUKHARAZ conserve la pleine propriété de ces actifs. M. MOUGHAMIR renonce à toute réclamation y afférente."
    />

    <AssetSection
      type="blue"
      titleAr="ب) أصول الطرف الثاني (السيد محمد)"
      titleFr="Actifs de la Deuxième Partie"
      assets={[
        { ar: "الكود المصدري والمستودعات (GitHub/Monorepo)", fr: "Le code source et les dépôts (GitHub/Monorepo)" },
        { ar: "التصميم المعماري وقواعد البيانات وخطوط الذكاء الاصطناعي", fr: "L'architecture, bases de données et pipelines IA" },
        { ar: "حسابات النشر والبنية التحتية (Vercel, Supabase)", fr: "Comptes de déploiement et infrastructure (Vercel, Supabase)" },
      ]}
      disclaimerAr="يحتفظ السيد محمد بالملكية الكاملة لهذه الأصول. تتنازل السيدة أمل عن أي مطالبة بها."
      disclaimerFr="M. MOUGHAMIR conserve la pleine propriété de ces actifs. Mme AIT OUKHARAZ renonce à toute réclamation y afférente."
    />

    <BilingualText
      ar="ج) الالتزامات المالية: يقر الطرفان بعدم وجود ديون متبادلة أو تكاليف مشتركة تستحق السداد. المبالغ المنفقة فردية وغير قابلة للاسترداد من الطرف الآخر."
      fr="c) Obligations financières : Les Parties reconnaissent l'absence de dettes mutuelles ou de coûts communs exigibles. Les fonds dépensés sont individuels et non récupérables auprès de l'autre Partie."
    />
  </Section>
);

export default AssetSeparationSection;