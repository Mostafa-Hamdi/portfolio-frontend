import "../globals.css";
import "../me.css";
import { fontVars } from "../fonts";
import { buildMetadata, jsonLd } from "../seo";
export { viewport } from "../seo";

export const metadata = buildMetadata("ar");

export default function ArabicRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={fontVars}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd("ar")) }} />
        {children}
      </body>
    </html>
  );
}
