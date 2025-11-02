import React, { useState, useRef } from "react";
import type { ChangeEvent } from "react";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import Header from "./components/Header";
import FileControls from "./components/FileControls";
import PreviewPanels from "./components/PreviewPanels";

const App: React.FC = () => {
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [signedUrl, setSignedUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<
    "idle" | "uploading" | "signing" | "sending" | "done" | "error"
  >("idle");
  const [progressText, setProgressText] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const fileToArrayBuffer = (file: File): Promise<ArrayBuffer> => file.arrayBuffer();

  const mockServerSign = async (file: File): Promise<Blob> => {
    setStatus("uploading");
    setProgressText("Uploading to mock server...");

    await new Promise((r) => setTimeout(r, 800));

    setStatus("signing");
    setProgressText("Signing on mock server...");

    const arrayBuffer = await fileToArrayBuffer(file);
    const pdfDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });

    const helvetica = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const pages = pdfDoc.getPages();

    pages.forEach((page, idx) => {
      const { width, height } = page.getSize();
      const text = `Signed by Mock Server — ${new Date().toLocaleDateString()} | Page ${
        idx + 1
      }`;
      const fontSize = Math.max(8, Math.min(20, Math.floor(width / 40)));

      page.drawText(text, {
        x: width - 18 - helvetica.widthOfTextAtSize(text, fontSize),
        y: 18,
        size: fontSize,
        font: helvetica,
        color: rgb(0.04, 0.4, 0.1),
        opacity: 0.9,
      });

      const watermarkText = "SIGNED";
      const wmSize = Math.max(36, Math.floor(Math.min(width, height) / 6));
      page.drawText(watermarkText, {
        x: width / 2 - helvetica.widthOfTextAtSize(watermarkText, wmSize) / 2,
        y: height / 2 - wmSize / 2,
        size: wmSize,
        font: helvetica,
        color: rgb(0.2, 0.2, 0.2),
        opacity: 0.08,
      });
    });

    await new Promise((r) => setTimeout(r, 1000));

    const signedBytes = await pdfDoc.save();
    const signedBlob = new Blob([new Uint8Array(signedBytes)], { type: "application/pdf" });

    await new Promise((r) => setTimeout(r, 400));

    return signedBlob;
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    setSignedUrl(null);
    setProgressText("");
    setStatus("idle");

    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== "application/pdf") {
      alert("Please upload a PDF file.");
      e.target.value = "";
      return;
    }

    setFileName(file.name);
    const url = URL.createObjectURL(file);
    setOriginalUrl(url);
  };

  const handleSign = async () => {
    const file = fileInputRef.current?.files?.[0];
    if (!file) {
      alert("Choose a PDF first.");
      return;
    }

    try {
      setStatus("sending");
      setProgressText("Sending PDF to mock server...");

      const signedBlob = await mockServerSign(file);
      const signedObjectUrl = URL.createObjectURL(signedBlob);
      setSignedUrl(signedObjectUrl);

      setStatus("done");
      setProgressText("Signed PDF ready.");
    } catch (err) {
      console.error(err);
      setStatus("error");
      setProgressText("An error occurred during signing.");
    }
  };

  const handleClear = () => {
    setOriginalUrl(null);
    setSignedUrl(null);
    setStatus("idle");
    setProgressText("");
    setFileName("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center p-4 sm:p-6">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-4 sm:p-6">
        <Header />

        <main className="space-y-4">
          <FileControls
            fileInputRef={fileInputRef}
            onChange={handleFileChange}
            onSign={handleSign}
            onClear={handleClear}
            fileName={fileName}
            status={status}
            progressText={progressText}
          />

          <PreviewPanels originalUrl={originalUrl} signedUrl={signedUrl} />
        </main>
      </div>
    </div>
  );
};

export default App;
