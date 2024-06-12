This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
"use client";
import React, { useEffect, useState } from "react";

const SelectionInput = ({
  value = "",
  label = "",
  errors = "",
  placeholder = "",
  inputProps = {},
  onChange = () => {},
  options = [],
  required = false,
  name = "",
}) => {
  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleChange = (e) => {
    onChange(e);
    setInputValue(e.target.value);
  };

  return (
    <div className="w-full ">
      {label && (
        <label className="text-base font-semibold ">
          {label} {required && <span style={{ color: "red" }}>*</span>}
        </label>
      )}
      <select
        name={name}
        value={inputValue}
        className="w-full border border-gray-300 shadow-md px-2 py-1 outline-none focus:border-[#2c3e50] rounded "
        {...inputProps}
        onChange={handleChange}
        placeholder={placeholder}
        autoComplete="off"
        required={required}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <p className="text-xs font-medium text-red-500 mt-1">{errors}</p>
    </div>
  );
};

export default SelectionInput;
"use client";
import React, { useEffect, useState } from "react";

const SimpleInput = ({
  value = "",
  label = "",
  errors = "",
  placeholder = "",
  inputProps = {},
  onChange = () => {},
  type = "text",
  required = false,
  name = "",
}) => {
  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleChange = (e) => {
    onChange(e);
    setInputValue(e.target.value);
  };

  return (
    <div className="w-full ">
      {label && (
        <label className="text-[16px] font-semibold ">
          {label} {required && <span style={{ color: "red" }}>*</span>}
        </label>
      )}
      <input
        name={name}
        value={inputValue}
        className="w-full border  border-gray-300 shadow-md px-2 py-1 outline-none focus:border-[#2c3e50] rounded "
        {...inputProps}
        onChange={handleChange}
        type={type}
        placeholder={placeholder}
        autoComplete="off"
        onKeyDown={(e) => {
          if (e.which === 38 || e.which === 40) {
            e.preventDefault();
          }
        }}
        onWheel={(e) => e.target.blur()}
        required={required}
      />
      <p className="text-xs font-medium text-red-500 mt-1">{errors}</p>
    </div>
  );
};

export default SimpleInput;
