import React from "react";

type Props = {
  originalUrl: string | null;
  signedUrl: string | null;
};

const PreviewPanels: React.FC<Props> = ({ originalUrl, signedUrl }) => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <h2 className="text-sm font-medium mb-2">Original PDF</h2>
        <div className="border rounded-lg overflow-hidden" style={{ minHeight: 180 }}>
          {originalUrl ? (
            <iframe title="original-pdf" src={originalUrl} style={{ width: "100%", height: 360, border: "none" }} />
          ) : (
            <div className="p-6 text-center text-gray-400">No PDF uploaded</div>
          )}
        </div>
      </div>

      <div>
        <h2 className="text-sm font-medium mb-2">Signed PDF</h2>
        <div className="border rounded-lg overflow-hidden" style={{ minHeight: 180 }}>
          {signedUrl ? (
            <iframe title="signed-pdf" src={signedUrl} style={{ width: "100%", height: 360, border: "none" }} />
          ) : (
            <div className="p-6 text-center text-gray-400">No signed PDF yet</div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PreviewPanels;
