import { useForm } from "react-hook-form";
export default function Form() {
  const {
    register,
    formState: { isValid },
  } = useForm({ mode: "onChange" });
  return (
    <label>
      Enter at least four letters{" "}
      <input
        {...register("name", { required: true, pattern: /^[a-z]{4,}$/i })}
      />
      {isValid ? "Valid" : "Invalid"}
    </label>
  );
}
