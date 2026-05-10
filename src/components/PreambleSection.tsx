import React from 'react';
import Section from './Section';
import BilingualText from './BilingualText';

const PreambleSection = () => (
  <Section titleAr="تمهيد" titleFr="Préambule" number="2">
    <BilingualText
      ar="بالإشارة إلى اتفاقية عدم الإفصاح الثنائية الموقعة بين الطرفين، يهدف هذا المستند إلى تنظيم الإنهاء الرسمي للمشروع المشترك، وتحديد حقوق الملكية الفكرية، وإبرام مرحلة ما بعد الإنهاء، دون إنشاء أي شراكة قانونية جديدة."
      fr="Référence faite à l'Accord bilatéral de non-divulgation signé entre les Parties, ce document vise à régir la résiliation officielle du projet commun, à définir les droits de propriété intellectuelle et à acter la phase post-dissolution, sans créer de nouveau partenariat juridique."
    />
  </Section>
);

export default PreambleSection;