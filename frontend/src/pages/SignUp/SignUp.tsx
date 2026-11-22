import FormInput from "../../components/FormInput/FormInput";
import fullNameImage from "../../assets/person.svg";
import phoneImage from "../../assets/phone.svg";
import emailImage from "../../assets/email.svg";
import lockImage from "../../assets/lock.svg";
import { type FormInputProps } from "../../components/FormInput/FormInput.tsx";
import { useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router";
import FormButton from "../../components/FormButton/FormButton.tsx";

const SignUp = () => {
  const [formName, setFormName] = useState("");
  const [formTelephone, setFormTelephone] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPassword, setFormPassword] = useState("");
  const [formConfirmPassword, setFormConfirmPassword] = useState("");

  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formName,
          phone: formTelephone,
          email: formEmail,
          password: formPassword,
          confirmPassword: formConfirmPassword,
        }),
      });

      if (response.status === 201) {
        navigate("/login");
        return;
      }

      const data = await response.json().catch(() => null);
      setError(
        typeof data?.message === "string"
          ? data.message
          : "Could not create the account. Try again.",
      );
    } catch {
      setError("Could not reach the server. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const formInputs: FormInputProps[] = [
    {
      text: "Full name",
      type: "text",
      image: fullNameImage,
      value: formName,
      setValue: setFormName,
    },
    {
      text: "Telephone",
      type: "tel",
      image: phoneImage,
      value: formTelephone,
      setValue: setFormTelephone,
    },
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
    {
      text: "Confirm Password",
      type: "password",
      image: lockImage,
      value: formConfirmPassword,
      setValue: setFormConfirmPassword,
    },
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className="sign-up-container w-full max-w-lg bg-blue-700 my-auto py-6 px-8 rounded-2xl flex flex-col gap-y-5 items-center"
    >
      <div className="text-center text-2xl font-bold text-white">
        Pregătit să devii influencer IT?
      </div>
      {formInputs.map((field: FormInputProps) => (
        <FormInput key={field.text} {...field} />
      ))}
      {error && (
        <p role="alert" className="text-sm text-white">
          {error}
        </p>
      )}
      <FormButton
        text={isSubmitting ? "Signing up..." : "Sign Up"}
        disabled={isSubmitting}
      ></FormButton>
    </form>
  );
};

export default SignUp;
