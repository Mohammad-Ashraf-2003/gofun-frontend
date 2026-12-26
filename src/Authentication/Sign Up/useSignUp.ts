import { useState, type ChangeEvent, type FormEvent } from "react";
import { signUpAction } from "../../../app/actions/auth";
import {
  initialForm,
  type SignUpDTO,
} from "../../Interfaces/Sign Up/SignUpInterfaces";
import Swal from "sweetalert2";

const useSignUp = (navigateTo: (path: string) => void) => {
  const [form, setForm] = useState<SignUpDTO>(initialForm);
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const updateField = (name: string, value: string) => {
    setForm((current) => ({
      ...current,
      [name]: ["birthDay", "birthMonth", "birthYear"].includes(name)
        ? Number(value)
        : value,
    }));
    setFieldErrors((current) => {
      const next = { ...current };
      delete next[name];
      if (
        name === "birthDay" ||
        name === "birthMonth" ||
        name === "birthYear"
      ) {
        delete next.birthDate;
      }
      if (name === "password" || name === "confirmPassword") {
        delete next.password;
        delete next.confirmPassword;
      }
      return next;
    });
    setErrorMessage("");
  };

  const handleTextChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.currentTarget;
    updateField(name, value);
  };

  const handleSelectChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = event.currentTarget;
    updateField(name, value);
  };

  const handleSignup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");
    setFieldErrors({});
    try {
      const result = await signUpAction(form);
      if (!result.ok) {
        if (result.errors) setFieldErrors(result.errors);
        else setErrorMessage(result.message);
        return;
      }

      await Swal.fire({
        title: result.message,
        icon: "success",
      });
      navigateTo("/Account");
    } catch {
      setErrorMessage("Signup failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const goToLogin = () => navigateTo("/Login");

  return {
    form,
    errorMessage,
    fieldErrors,
    isSubmitting,
    passwordVisible,
    confirmPasswordVisible,
    togglePasswordVisibility: () => setPasswordVisible((visible) => !visible),
    toggleConfirmPasswordVisibility: () =>
      setConfirmPasswordVisible((visible) => !visible),
    goToLogin,
    handleTextChange,
    handleSelectChange,
    handleSignup,
  };
};

export default useSignUp;
