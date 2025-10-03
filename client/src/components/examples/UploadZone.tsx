import UploadZone from '../UploadZone';

export default function UploadZoneExample() {
  return (
    <UploadZone 
      onUpload={(file) => console.log('File uploaded:', file.name)}
      isProcessing={false}
    />
  );
}
