import type { MouseEventHandler } from "react";

type FormButtonProps = {
  text: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
};

const FormButton = ({ text, onClick }: FormButtonProps) => {
  return (
    <button
      className="rounded-md cursor-pointer p-4 bg-black hover:bg-gray-800 text-white font-bold w-full lg:w-1/2 shadow-md"
      onClick={onClick}
    >
      {text}
    </button>
  );
};

export default FormButton;
