import "@fontsource-variable/noto-sans-arabic";
import "./globals.css";
export const metadata = {
  title: "برومبتلي | موسوعة اختصارات البرومبت",
  description:
    "ابحث عن أوامر الذكاء الاصطناعي الرسمية وقوالب البرومبت العربية وانسخها واحفظها.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
