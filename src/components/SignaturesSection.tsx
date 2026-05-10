import React from 'react';
import Section from './Section';
import SignatureBlock from './SignatureBlock';

const SignaturesSection = () => (
  <Section titleAr="التوقيعات" titleFr="Signatures" number="6">
    <div className="flex flex-col md:flex-row justify-between gap-12 mt-8">
      <SignatureBlock
        role="الطرف الأول / Première Partie"
        name="السيدة أمل أيت أوخراز / Madame AIT OUKHARAZ Amal"
        label="التوقيع / Signature"
      />
      <SignatureBlock
        role="الطرف الثاني / Deuxième Partie"
        name="السيد محمد مغامر / Monsieur MOUGHAMIR Mohamed"
        label="التوقيع / Signature"
      />
    </div>
  </Section>
);

export default SignaturesSection;