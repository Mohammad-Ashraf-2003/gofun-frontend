import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { loginAction } from "../../../../app/actions/auth";

const useLoginFormPanelLogic = () => {
  const router = useRouter();
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const goToSignUp = () => {
    router.push("/SignUp");
  };

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");
    try {
      const result = await loginAction({ emailOrPhone, password });
      if (!result.ok) {
        setErrorMessage(result.message);
        return;
      }

      router.replace("/Account");
      router.refresh();
    } catch {
      setErrorMessage("Login failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    emailOrPhone,
    setEmailOrPhone,
    password,
    setPassword,
    passwordVisible,
    togglePasswordVisibility: () => setPasswordVisible((visible) => !visible),
    errorMessage,
    isSubmitting,
    handleLogin,
    goToSignUp,
  };
};

export default useLoginFormPanelLogic;
