import React from 'react';
import Section from './Section';
import BilingualListItem from './BilingualListItem';

const PostMortemSection = () => (
  <Section titleAr="المرحلة الثالثة: ما بعد الإنهاء" titleFr="Phase 3 : Post-Mortem" number="5">
    <ul className="space-y-4">
      <BilingualListItem
        ar="استمرار السرية: تظل بنود السرية في اتفاقية عدم الإفصاح الأصلية سارية المفعول بشكل دائم بشأن المعلومات التقنية والاستراتيجية."
        fr="Survie de la confidentialité : Les clauses de confidentialité de la NDA originale demeurent en vigueur indéfiniment concernant les informations techniques et stratégiques."
      />
      <BilingualListItem
        ar="عدم التشهير: يتعهد الطرفان بالامتناع عن أي تصريحات عامة أو خاصة تسيء لسمعة الطرف الآخر أو تقلل من جهوده لمدة 12 شهراً."
        fr="Non-dénigrement : Les Parties s'engagent à s'abstenir de tout propos public ou privé nuisant à la réputation ou aux efforts de l'autre Partie pendant 12 mois."
      />
      <BilingualListItem
        ar="الأرشفة: يقوم كل طرف بحفظ نسخة من بياناته الخاصة وأصوله خلال 7 أيام من التوقيع، ثم حذف الوصول المشترك."
        fr="Archivage : Chaque Partie archive ses données et actifs propres sous 7 jours suivant la signature, puis supprime les accès partagés."
      />
    </ul>
  </Section>
);

export default PostMortemSection;