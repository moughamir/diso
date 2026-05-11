import React from 'react';
import BilingualText from './BilingualText';

export interface ChecklistItemProps {
  ar: string;
  fr: string;
}

const ChecklistItem: React.FC<ChecklistItemProps> = ({ ar, fr }) => (
  <div className="checklist-item flex flex-col md:flex-row md:gap-3 p-2 hover:bg-gray-50 rounded">
    <span className="md:w-1/2 text-right dir-rtl text-gray-800 mb-1 md:mb-0" dir="rtl" lang="ar">{ar}</span>
    <span className="md:w-1/2 text-left text-gray-600 pl-2 md:pl-4 border-t md:border-t-0 md:border-l border-gray-200 pt-1 md:pt-0" lang="fr">{fr}</span>
  </div>
);

export default ChecklistItem;

export const SafeChecklistSection = () => (
  <section className="section mb-6">
    <h3 className="font-bold text-base text-slate-900 border-b border-gray-300 pb-2 mb-3">
      2. قائمة التحقق: منع النزاع / Checklist : Prévention des Conflits
    </h3>
    <div className="space-y-2">
      <ChecklistItem
        ar="☐ توقيع اتفاقية شريك مؤسس قبل بدء العمل (تحديد الحصص، الأدوار، آلية الخروج)"
        fr="☐ Signer un accord de co-fondateur avant de commencer (répartition, rôles, clause de sortie)"
      />
      <ChecklistItem
        ar="☐ إنشاء سجل مساهمات مشترك (جدول أسبوعي: ساعات، نفقات، تسليمات)"
        fr="☐ Créer un registre de contributions partagé (tableau hebdo : heures, dépenses, livrables)"
      />
      <ChecklistItem
        ar="☐ تعريف 'MVP' بشكل مكتوب: ما هو الحد الأدنى القابل للعرض خارجياً؟"
        fr="☐ Définir le 'MVP' par écrit : quel est le minimum présentable à l'externe ?"
      />
      <ChecklistItem
        ar="☐ جدولة اجتماع تنسيق أسبوعي ثابت (حتى لو 10 دقائق)"
        fr="☐ Planifier une réunion de coordination hebdomadaire fixe (même 10 min)"
      />
      <ChecklistItem
        ar="☐ توثيق أي اتصال خارجي مهم (عميل، صحفي، مستثمر) في قناة مشتركة"
        fr="☐ Documenter tout contact externe important (client, journaliste, investisseur) dans un canal partagé"
      />
      <ChecklistItem
        ar="☐ مراجعة شهرية: 'هل ما زلنا متفقين على الرؤية والأدوار؟'"
        fr="☐ Revue mensuelle : 'Sommes-nous toujours alignés sur la vision et les rôles ?'"
      />
      <ChecklistItem
        ar="☐ تحديد 'إشارة حمراء' مسبقة: متى نطلب وساطة خارجية؟"
        fr="☐ Définir un 'signal rouge' préalable : quand solliciter une médiation externe ?"
      />
    </div>
  </section>
);