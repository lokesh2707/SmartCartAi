import { useState, useRef } from "react";
import { Upload, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Shopping_lifestyle_hero_image_7ddaa2df.png";

interface UploadZoneProps {
  onUpload?: (file: File) => void;
  isProcessing?: boolean;
}

export default function UploadZone({ onUpload, isProcessing = false }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && (file.type.startsWith('image/') || file.type.startsWith('text/'))) {
      processFile(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    setUploadedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
    onUpload?.(file);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="relative w-full min-h-[400px] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#232F3E]/80 to-[#232F3E]/60" />
      
      <div className="relative z-10 container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Upload Your Shopping List
          </h2>
          <p className="text-lg text-white/90">
            Transform handwritten or printed lists into smart carts instantly with AI
          </p>
        </div>

        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleClick}
          className={`max-w-2xl mx-auto border-2 border-dashed rounded-md p-12 transition-all cursor-pointer hover-elevate ${
            isDragging ? 'border-[#067D62] bg-[#067D62]/10' : uploadedFile ? 'border-[#067D62]' : 'border-primary'
          } bg-white/95`}
          data-testid="upload-zone"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,text/*"
            onChange={handleFileSelect}
            className="hidden"
            data-testid="input-file"
          />

          {isProcessing ? (
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-16 w-16 text-primary animate-spin" />
              <p className="text-lg font-medium text-foreground">Processing your list...</p>
            </div>
          ) : uploadedFile ? (
            <div className="flex flex-col items-center gap-4">
              <CheckCircle className="h-16 w-16 text-[#067D62]" />
              <div className="text-center">
                <p className="text-lg font-medium text-foreground mb-2">List Uploaded Successfully!</p>
                <p className="text-sm text-muted-foreground">{uploadedFile.name}</p>
              </div>
              {preview && (
                <img src={preview} alt="Preview" className="mt-4 max-h-40 rounded-md border" />
              )}
              <Button variant="outline" onClick={(e) => { e.stopPropagation(); setUploadedFile(null); setPreview(null); }} data-testid="button-upload-new">
                Upload New List
              </Button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <Upload className="h-16 w-16 text-primary" />
              <div className="text-center">
                <p className="text-lg font-medium text-foreground mb-2">
                  Drag and drop your list here
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  or click to browse files
                </p>
                <p className="text-xs text-muted-foreground">
                  Supports images and text files
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
