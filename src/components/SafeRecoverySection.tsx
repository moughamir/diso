import React from 'react';
import BilingualText from './BilingualText';

export const SafeRecoverySection = () => (
  <section className="section mb-6">
    <h3 className="font-bold text-base text-slate-900 border-b border-gray-300 pb-2 mb-3">
      3. بروتوكول التعافي عند حدوث نزاع / Protocole de Récupération en Cas de Conflit
    </h3>
    <div className="bg-amber-50 border border-amber-200 p-4 rounded mb-4 print-border">
      <h4 className="font-bold text-amber-900 mb-2 text-sm">المرحلة 1: التهدئة / Phase 1 : Apaisement</h4>
      <BilingualText
        ar="• إيقاف النقاش عبر الرسائل النصية • تحديد موعد محدد للحديث وجهاً لوجه (24-48 ساعة) • كل طرف يكتب مخاوفه بشكل منفصل قبل الاجتماع"
        fr="• Arrêter les discussions par messages • Fixer un rendez-vous en présentiel (24-48h) • Chaque Partie note ses préoccupations séparément avant la réunion"
      />
    </div>
    <div className="bg-blue-50 border border-blue-200 p-4 rounded mb-4 print-border">
      <h4 className="font-bold text-blue-900 mb-2 text-sm">المرحلة 2: الحوار المنظم / Phase 2 : Dialogue Structuré</h4>
      <BilingualText
        ar="• استخدام قالب: 'ملاحظة → شعور → احتياج → طلب' • التركيز على الحقائق القابلة للتحقق فقط • تجنب 'أنت دائماً/أبداً'"
        fr="• Utiliser le cadre : 'Observation → Sentiment → Besoin → Demande' • Se limiter aux faits vérifiables • Éviter 'tu toujours/jamais'"
      />
    </div>
    <div className="bg-green-50 border border-green-200 p-4 rounded print-border">
      <h4 className="font-bold text-green-900 mb-2 text-sm">المرحلة 3: القرار أو الفصل / Phase 3 : Décision ou Séparation</h4>
      <BilingualText
        ar="• خيار أ: إعادة التعيين بأدوار/مواعيد جديدة مكتوبة • خيار ب: فصل الأصول بشكل نظيف باستخدام اتفاقية موقعة • لا وسط: إما التزام كامل أو خروج كريم"
        fr="• Option A : Redéfinition avec rôles/échéances écrits • Option B : Séparation propre des actifs via accord signé • Pas de demi-mesure : engagement total ou sortie digne"
      />
    </div>
  </section>
);