import { Suspense } from "react";
import PropertyPreviewClient from "./PropertyPreviewClient";

export default function PropertyPreviewPage() {
  return (
    <Suspense
      fallback={
        <main className="yp-preview-page">
          <div className="yp-preview-loading">PortfÃ¶y Ã¶nizlemesi hazÄ±rlanÄ±yorâ€¦</div>
        </main>
      }
    >
      <PropertyPreviewClient />
    </Suspense>
  );
}