import React from "react";
import type { ChangeEvent } from "react";

type Props = {
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSign: () => void;
  onClear: () => void;
  fileName: string;
  status: "idle" | "uploading" | "signing" | "sending" | "done" | "error";
  progressText: string;
};

const FileControls: React.FC<Props> = ({
  fileInputRef,
  onChange,
  onSign,
  onClear,
  fileName,
  status,
  progressText,
}) => {
  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <label className="flex-1">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            onChange={onChange}
            className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
        </label>

        <div className="flex gap-2">
          <button
            onClick={onSign}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium disabled:opacity-60"
            disabled={!fileInputRef.current?.files?.[0] || status === "sending" || status === "signing"}
          >
            {status === "sending" || status === "signing" ? "Processing..." : "Send to Sign"}
          </button>

          <button
            onClick={onClear}
            className="px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-700"
          >
            Clear
          </button>
        </div>
      </div>

      {fileName && (
        <div className="text-sm text-gray-600">
          Selected: <span className="font-medium">{fileName}</span>
        </div>
      )}

      {progressText && <div className="text-sm text-indigo-600">{progressText}</div>}
    </>
  );
};

export default FileControls;
