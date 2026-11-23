import FormInput from "../../components/FormInput/FormInput";
import emailImage from "../../assets/email.svg";
import lockImage from "../../assets/lock.svg";
import { type FormInputProps } from "../../components/FormInput/FormInput.tsx";
import { useState, type SubmitEvent } from "react";
import FormButton from "../../components/FormButton/FormButton.tsx";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../hooks/auth.ts";

const Login = () => {
  const [formEmail, setFormEmail] = useState("");
  const [formPassword, setFormPassword] = useState("");

  const formInputs: FormInputProps[] = [
    {
      text: "E-mail",
      type: "email",
      image: emailImage,
      value: formEmail,
      setValue: setFormEmail,
    },
    {
      text: "Password",
      type: "password",
      image: lockImage,
      value: formPassword,
      setValue: setFormPassword,
    },
  ];

  const navigate = useNavigate();
  const { login } = useAuth();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    setError("");
    setIsSubmitting(true);

    try {
      await login(formEmail, formPassword);
      navigate("/profile", { replace: true });
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not log in");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="sign-up-container w-full max-w-lg bg-blue-700 my-auto py-6 px-8 rounded-2xl flex flex-col gap-y-5 items-center"
    >
      <div className="text-center text-2xl font-bold text-white">
        Bine ai revenit, influencer IT!
      </div>
      {formInputs.map((field: FormInputProps) => (
        <FormInput key={field.text} {...field} />
      ))}
      {error && (
        <p role="alert" className="text-white">
          {error}
        </p>
      )}
      <FormButton text={isSubmitting ? "Logging in…" : "Log in"} disabled={isSubmitting} />
      <div className="font-bold text-white underline">
        <Link to="/login/forgot-password">Forgot password</Link>
      </div>
      <div className="font-bold text-white">
        No account? press here to{" "}
        <Link to="/register" className="underline text-blue-200">
          sign up
        </Link>
        .
      </div>
    </form>
  );
};

export default Login;
