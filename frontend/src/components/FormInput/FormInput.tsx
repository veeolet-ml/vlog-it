export type FormInputProps = {
  text: string;
  image: string;
  value: string;
  setValue: (value: string) => void;
};

const FormInput = ({ text, image, value, setValue }: FormInputProps) => {
  return (
    <div className="input-wrapper flex gap-x-4 w-full border-b border-gray-50 py-2">
      <img src={image} alt="${image}" />
      <input
        className="flex-1 placeholder:text-white"
        type="text"
        value={value}
        onChange={(e) => setValue(e.currentTarget.value)}
        placeholder={text}
      />
    </div>
  );
};

export default FormInput;
