import { useState, useRef, type ChangeEvent, type DragEvent } from 'react';
import { UploadCloud, X, ImageIcon } from 'lucide-react';

interface DragDropUploadProps {
  label: string;
  preview: string | null;
  onFileSelect: (file: File | null) => void;
}

export default function DragDropUpload({ label, preview, onFileSelect }: DragDropUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File | null) => {
    if (file && file.type.startsWith('image/')) {
      onFileSelect(file);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0] || null);
  };

  const handleRemove = () => {
    onFileSelect(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">{label}</label>
      {preview ? (
        <div className="relative rounded-xl overflow-hidden border border-slate-200 group">
          <img src={preview} alt="预览" className="w-full h-48 object-cover" />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`cursor-pointer rounded-xl border-2 border-dashed h-48 flex flex-col items-center justify-center gap-3 transition-all duration-200 ${
            isDragging
              ? 'border-blue-500 bg-blue-50'
              : 'border-slate-300 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/50'
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center">
            {isDragging ? <ImageIcon className="w-6 h-6 text-blue-500" /> : <UploadCloud className="w-6 h-6 text-slate-500" />}
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-slate-600">拖拽图片到此处，或点击上传</p>
            <p className="text-xs text-slate-400 mt-1">支持 JPG, PNG, WebP · 建议 16:9 比例</p>
          </div>
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
}
