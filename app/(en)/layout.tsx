import "../globals.css";
import "../me.css";
import { fontVars } from "../fonts";
import { buildMetadata, jsonLd } from "../seo";
export { viewport } from "../seo";

export const metadata = buildMetadata("en");

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={fontVars}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd("en")) }} />
        {children}
      </body>
    </html>
  );
}
