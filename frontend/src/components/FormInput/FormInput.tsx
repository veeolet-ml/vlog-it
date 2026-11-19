export type FormInputProps = {
  text: string;
  type: "text" | "tel" | "email" | "password";
  image: string;
  value: string;
  setValue: (value: string) => void;
};

const FormInput = ({ text, type, image, value, setValue }: FormInputProps) => {
  return (
    <div className="input-wrapper flex gap-x-4 w-full border-b border-gray-50 py-2">
      <img src={image} alt="${image}" />
      <input
        className="flex-1 text-white placeholder:text-gray-150 p-2 rounded
        bg-transparent outline-none focus-within:bg-blue-600"
        type={type}
        value={value}
        onChange={(e) => setValue(e.currentTarget.value)}
        placeholder={text}
      />
    </div>
  );
};

export default FormInput;
