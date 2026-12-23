import { useDropzone } from "react-dropzone";
export default function Drop() {
  const d = useDropzone({ maxFiles: 1 });
  return (
    <div {...d.getRootProps()}>
      <input {...d.getInputProps()} />
      Choose one local file ·{" "}
      {d.acceptedFiles[0]?.name ||
        (d.fileRejections.length ? "Too many files" : "Nothing uploaded")}
    </div>
  );
}
