import { toast, Toaster } from "sonner";
export default function Toast() {
  return (
    <>
      <Toaster />
      <button onClick={() => toast.success("Saved", { id: "save" })}>
        Show notification
      </button>
    </>
  );
}
