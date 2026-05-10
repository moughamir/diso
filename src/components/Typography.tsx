type TextDir = "rtl" | "ltr"
export const H1 = ({ dir, text }: { dir?: TextDir, text: string }) => (
  <h1 dir={dir || "ltr"} className="text-3xl font-bold mb-2 print:text-3xl">{ text}</h1>
)

export const H3 = ({ ar, fr}:{ar: string, fr: string}) => (
  <h3 className="font-bold text-amber-900 mb-3 text-lg print:text-black">
    <span dir="rtl">{ ar}</span>
    <span dir="ltr">{fr}</span>
  </h3>

)
