import React from 'react';
import Section from './Section';
import BilingualText from './BilingualText';

const PreMortemSection = () => (
  <Section titleAr="المرحلة الأولى: ما قبل الإنهاء" titleFr="Phase 1 : Pré-Mortem" number="3">
    <BilingualText
      ar="يقر الطرفان بأنهما اتفقا على إنهاء التعاون في تطوير المشروع بشكل نهائي. تم استعراض سجل المساهمات والاتفاق على أن كل طرف يحتفظ بالأصول التي أنتجها أو مولها بشكل منفصل."
      fr="Les Parties reconnaissent avoir convenu de mettre fin définitivement à la collaboration de développement du Projet. Le registre des contributions a été examiné et il est convenu que chaque Partie conserve les actifs qu'elle a produits ou financés de manière indépendante."
    />
  </Section>
);

export default PreMortemSection;