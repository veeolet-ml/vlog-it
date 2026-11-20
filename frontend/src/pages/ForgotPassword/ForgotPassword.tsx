import FormInput from "../../components/FormInput/FormInput";
import emailImage from "../../assets/email.svg";
import { type FormInputProps } from "../../components/FormInput/FormInput.tsx";
import { useState } from "react";
import FormButton from "../../components/FormButton/FormButton.tsx";

const ForgotPassword = () => {
  const [formEmail, setFormEmail] = useState("");

  const formInputs: FormInputProps[] = [
    {
      text: "E-mail",
      type: "email",
      image: emailImage,
      value: formEmail,
      setValue: setFormEmail,
    },
  ];

  return (
    <div className="sign-up-container w-full max-w-lg bg-blue-700 my-auto pt-6 pb-12 px-8 rounded-2xl flex flex-col gap-y-5 items-center">
      <div className="text-center text-2xl font-bold text-white">Forgot Password</div>
      {formInputs.map((field: FormInputProps) => (
        <FormInput key={field.text} {...field} />
      ))}
      <FormButton text="Send" onClick={() => {}}></FormButton>
    </div>
  );
};

export default ForgotPassword;
