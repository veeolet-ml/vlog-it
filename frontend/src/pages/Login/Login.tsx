import FormInput from "../../components/FormInput/FormInput";
import emailImage from "../../assets/email.svg";
import lockImage from "../../assets/lock.svg";
import { type FormInputProps } from "../../components/FormInput/FormInput.tsx";
import { useState } from "react";
import FormButton from "../../components/FormButton/FormButton.tsx";
import { Link } from "react-router";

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

  return (
    <div className="sign-up-container w-full max-w-lg bg-blue-700 my-auto py-6 px-8 rounded-2xl flex flex-col gap-y-5 items-center">
      <div className="text-center text-2xl font-bold text-white">
        Bine ai revenit, influencer IT!
      </div>
      {formInputs.map((field: FormInputProps) => (
        <FormInput key={field.text} {...field} />
      ))}
      <FormButton text="Log in" onClick={() => {}}></FormButton>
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
    </div>
  );
};

export default Login;
