type FormButtonProps = {
  text: string;
  disabled?: boolean;
};

const FormButton = ({ text, disabled = false }: FormButtonProps) => {
  return (
    <button
      className="rounded-md cursor-pointer p-4 bg-black hover:bg-gray-800 text-white font-bold w-full lg:w-1/2 shadow-md mt-8"
      type="submit"
      disabled={disabled}
    >
      {text}
    </button>
  );
};

export default FormButton;
