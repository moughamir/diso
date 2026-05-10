import React from 'react';
import Section from './Section';
import PartyCard from './PartyCard';
import BilingualParagraph from './BilingualParagraph';

const PartiesSection = () => (
  <Section titleAr="تعريف الأطراف" titleFr="Identification des Parties" number="1">
    <BilingualParagraph
      ar="تم إبرام هذا الملحق بين:"
      fr="Le présent addendum est conclu entre :"
    />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <PartyCard
        role="الطرف الأول / Première Partie"
        name="السيدة أمل أيت أوخراز"
        details="بطاقة وطنية: KB152795"
        frName="Madame AIT OUKHARAZ Amal"
        frDetails="Carte d'Identité Nationale : KB152795"
      />
      <PartyCard
        role="الطرف الثاني / Deuxième Partie"
        name="السيد محمد مغامر"
        details="بطاقة وطنية: BK356329"
        frName="Monsieur MOUGHAMIR Mohamed"
        frDetails="Carte d'Identité Nationale : BK356329"
      />
    </div>
  </Section>
);

export default PartiesSection;