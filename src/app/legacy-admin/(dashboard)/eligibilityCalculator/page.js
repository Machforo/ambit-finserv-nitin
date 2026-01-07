"use client";
import React, { useState } from "react";

const EligibilityCalculator = () => {
  function FormComponent({ onSubmit }) {
    const [inputs, setInputs] = useState([]);
    const [types, setTypes] = useState([]);

    const handleInputChange = (e, index) => {
      const { name, value } = e.target;
      const newInputs = [...inputs];
      newInputs[index] = { ...newInputs[index], [name]: value };
      setInputs(newInputs);
    };

    const handleDropdownChange = (e, index) => {
      const { value } = e.target;
      const newTypes = [...types];
      newTypes[index] = value;
      setTypes(newTypes);
    };

    const handleSubmit = (e) => {
      e.preventDefault();


      if (
        inputs.some((input) => Object.values(input).some((value) => !value))
      ) {
        alert("Please fill in all fields before submitting.");
        return;
      }

      const data = inputs.map((input, index) => ({
        inputs: input,
        type: types[index],
      }));
      onSubmit(data);
    };

   const addInputField = () => {
     const newInput = { banner: ""  };
     setInputs([...inputs, newInput]);
     setTypes([...types, ""]);
   };


    return (
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto p-6 bg-gray-100 rounded-md shadow-md"
      >
        {inputs.map((input, index) => (
          <div key={index} className="mb-4">
            <input
              type="text"
              name="banner"
              placeholder="Enter Banner"
              value={input.banner || ""}
              onChange={(e) => handleInputChange(e, index)}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500"
            />
            <select
              value={types[index]}
              onChange={(e) => handleDropdownChange(e, index)}
              className="block w-full mt-2 px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500"
            >
              <option value="">Select Type</option>
              <option value="text">Text</option>
              <option value="number">Number</option>
              <option value="range">Range</option>
            </select>
          </div>
        ))}
        <div className="flex justify-between">
          <button
            type="button"
            onClick={addInputField}
            className="px-4 py-2 text-white bg-red-600 rounded-md hover:bg-red-500 focus:outline-none focus:bg-red-500"
          >
            Add Field
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-white bg-red-600 rounded-md hover:bg-red-500 focus:outline-none focus:bg-red-500"
          >
            Submit
          </button>
        </div>
      </form>
    );
  }

  function RenderDataComponent({ jsonData }) {
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
    const [num3, setNum3] = useState(0);
    const [operator1, setOperator1] = useState("");
    const [operator2, setOperator2] = useState("");
    const [result, setResult] = useState("");

    const handleNum1Change = (e) => {
      setNum1(e.target.value);
    };

    const handleNum2Change = (e) => {
      setNum2(e.target.value);
    };

    const handleNum3Change = (e) => {
      setNum3(e.target.value);
    };

    const handleOperator1Change = (e) => {
      setOperator1(e.target.value);
    };

    const handleOperator2Change = (e) => {
      setOperator2(e.target.value);
    };

    const handleCalculate = () => {
      const n1 = parseFloat(num1);
      const n2 = parseFloat(num2);
      const n3 = parseFloat(num3);

      let tempResult;

      switch (operator1) {
        case "+":
          tempResult = n1 + n2;
          break;
        case "-":
          tempResult = n1 - n2;
          break;
        case "*":
          tempResult = n1 * n2;
          break;
        case "/":
          tempResult = n1 / n2;
          break;
        case "%":
          tempResult = (n1 * n2) / 100;
          break;
        default:
          tempResult = NaN;
      }

      switch (operator2) {
        case "+":
          setResult(tempResult + n3);
          break;
        case "-":
          setResult(tempResult - n3);
          break;
        case "*":
          setResult(tempResult * n3);
          break;
        case "/":
          setResult(tempResult / n3);
          break;
        case "%":
          setResult((tempResult * n3) / 100);
          break;
        default:
          setResult(NaN);
      }
    };

    return (
      <div className="flex flex-col items-center">
        {jsonData.map((data, index) => (
          <div key={index} className="mb-2 mt-4">
            <input
              type={data.type}
              value={data.inputs.banner}
              className="border-[1px] border-black px-2 py-1 mr-2 rounded"
            />
          </div>
        ))}
        <div className="flex mt-4">
          <input
            type="number"
            placeholder="Enter number 1"
            value={num1}
            className="border-[1px] border-black px-2 py-1 mr-2 rounded"
            onChange={handleNum1Change}
          />
          <select
            value={operator1}
            onChange={handleOperator1Change}
            className="border-[1px] border-black px-2 py-1 mr-2 rounded"
          >
            <option value="">Select Operator</option>
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">*</option>
            <option value="/">/</option>
            <option value="%">%</option>
          </select>
          <input
            type="number"
            placeholder="Enter number 2"
            value={num2}
            className="border-[1px] border-black px-2 py-1 mr-2 rounded"
            onChange={handleNum2Change}
          />
          <select
            value={operator2}
            onChange={handleOperator2Change}
            className="border-[1px] border-black px-2 py-1 mr-2 rounded"
          >
            <option value="">Select Operator</option>
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">*</option>
            <option value="/">/</option>
            <option value="%">%</option>
          </select>
          <input
            type="number"
            placeholder="Enter number 3"
            value={num3}
            className="border-[1px]  border-black px-2 py-1 mr-2 rounded"
            onChange={handleNum3Change}
          />
          <button
            className=" px-2 py-1 bg-red-600 text-white rounded-md hover:bg-red-500 focus:outline-none focus:bg-red-500"
            onClick={handleCalculate}
          >
            Calculate
          </button>
        </div>
        <div className="mt-2">Result: {result}</div>
      </div>
    );
  }

  const ParentComponent = () => {
    const [jsonData, setJsonData] = useState([]);

    const handleFormSubmit = (data) => {
      setJsonData([...jsonData, ...data]);
    };

    return (
      <div>
        <FormComponent onSubmit={handleFormSubmit} />
        <RenderDataComponent jsonData={jsonData} />
      </div>
    );
  };

  return (
    <div className="flex justify-around">
      <ParentComponent />
    </div>
  );
};

export default EligibilityCalculator;
