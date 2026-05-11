import React from 'react';
import BilingualText from './BilingualText';

export const SafeContributionTemplateSection = () => (
  <section className="section mb-6">
    <h3 className="font-bold text-base text-slate-900 border-b border-gray-300 pb-2 mb-3">
      5. نموذج تتبع المساهمات الأسبوعي / Modèle de Suivi Hebdomadaire des Contributions
    </h3>
    <div className="overflow-x-auto">
      <table className="w-full text-[10px] border border-gray-300 print-border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-300 p-2 text-right" dir="rtl">التاريخ / Date</th>
            <th className="border border-gray-300 p-2 text-right" dir="rtl">الطرف / Partie</th>
            <th className="border border-gray-300 p-2 text-right" dir="rtl">نوع المساهمة / Type</th>
            <th className="border border-gray-300 p-2 text-right" dir="rtl">الوصف / Description</th>
            <th className="border border-gray-300 p-2 text-right" dir="rtl">القيمة المرجعية / Valeur de Référence</th>
            <th className="border border-gray-300 p-2 text-center">✅</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 p-2" dir="rtl">__/__/____</td>
            <td className="border border-gray-300 p-2" dir="rtl">أمل / Amal</td>
            <td className="border border-gray-300 p-2" dir="rtl">نقد / Argent</td>
            <td className="border border-gray-300 p-2" dir="rtl">رسوم علامة تجارية</td>
            <td className="border border-gray-300 p-2 text-center">1,250 MAD</td>
            <td className="border border-gray-300 p-2 text-center">☐</td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2" dir="rtl">__/__/____</td>
            <td className="border border-gray-300 p-2" dir="rtl">محمد / Mohamed</td>
            <td className="border border-gray-300 p-2" dir="rtl">وقت تقني / Temps technique</td>
            <td className="border border-gray-300 p-2" dir="rtl">تطوير واجهة Studio</td>
            <td className="border border-gray-300 p-2 text-center">~12h × [___] MAD</td>
            <td className="border border-gray-300 p-2 text-center">☐</td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2" dir="rtl">__/__/____</td>
            <td className="border border-gray-300 p-2" dir="rtl">أمل / Amal</td>
            <td className="border border-gray-300 p-2" dir="rtl">اتصال خارجي / Contact externe</td>
            <td className="border border-gray-300 p-2" dir="rtl">مقابلة La Tribune</td>
            <td className="border border-gray-300 p-2 text-center">غير مُقَيم / Non valorisé</td>
            <td className="border border-gray-300 p-2 text-center">☐</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p className="text-[10px] text-gray-500 mt-2 italic">
      <BilingualText
        ar="ملاحظة: هذا الجدول لأغراض الشفافية والتوثيق فقط، ولا يُنشئ التزاماً مالياً ما لم يُتفق عليه كتابياً بشكل منفصل."
        fr="Note : Ce tableau sert uniquement à la transparence et à la documentation, et ne crée aucune obligation financière sauf accord écrit séparé."
      />
    </p>
  </section>
);