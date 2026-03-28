interface UploadDropzoneProps {
  acceptedFiles: string;
  isActive: boolean;
  isLoading: boolean;
  title: string;
  description: string;
  hint: string;
  activeMessage: string;
  buttonLabel: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onDragEnter: (event: React.DragEvent<HTMLLabelElement>) => void;
  onDragLeave: (event: React.DragEvent<HTMLLabelElement>) => void;
  onDragOver: (event: React.DragEvent<HTMLLabelElement>) => void;
  onDrop: (event: React.DragEvent<HTMLLabelElement>) => void;
}

export function UploadDropzone({
  acceptedFiles,
  isActive,
  isLoading,
  title,
  description,
  hint,
  activeMessage,
  buttonLabel,
  onChange,
  onDragEnter,
  onDragLeave,
  onDragOver,
  onDrop
}: UploadDropzoneProps) {
  return (
    <label
      className={`group block rounded-[2rem] border border-dashed p-8 text-center transition sm:p-10 ${
        isActive
          ? 'border-teal-500 bg-teal-50 shadow-[0_20px_80px_rgba(15,118,110,0.12)]'
          : 'border-slate-300 bg-white/85 shadow-[0_18px_60px_rgba(15,23,42,0.08)] hover:border-teal-400 hover:bg-white'
      } ${isLoading ? 'cursor-wait' : 'cursor-pointer'}`}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <input
        type="file"
        accept={acceptedFiles}
        onChange={onChange}
        className="hidden"
        disabled={isLoading}
      />

      <div className="mx-auto flex max-w-2xl flex-col items-center gap-5">
        <div className="flex h-18 w-18 items-center justify-center rounded-3xl bg-slate-900 text-white shadow-[0_20px_50px_rgba(15,23,42,0.22)]">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M12 16V7" strokeLinecap="round" />
            <path d="M8.5 10.5 12 7l3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5 17.5c0 1.38 1.12 2.5 2.5 2.5h9c1.38 0 2.5-1.12 2.5-2.5" strokeLinecap="round" />
          </svg>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            {isActive ? activeMessage : title}
          </h2>
          <p className="mx-auto max-w-xl text-base leading-7 text-slate-600">{description}</p>
        </div>

        <div className="inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm">
          {buttonLabel}
        </div>

        <p className="text-sm text-slate-500">{hint}</p>
      </div>
    </label>
  );
}
