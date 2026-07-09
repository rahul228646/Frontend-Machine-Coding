import React, { useState } from "react";

const schema = [
  {
    name: "name",
    label: "Name",
    type: "text",
    rules: [
      {
        type: "required",
        message: "Name is required",
      },
    ],
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    rules: [
      {
        type: "required",
        message: "Email is required",
      },
      {
        type: "regex",
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: "Invalid email",
      },
    ],
  },
  {
    name: "age",
    label: "Age",
    type: "number",
    rules: [
      {
        type: "required",
        message: "Age is required",
      },
    ],
  },
  {
    name: "gender",
    label: "Gender",
    type: "select",
    options: ["Male", "Female", "Other"],
  },
  {
    name: "terms",
    label: "Accept Terms",
    type: "checkbox",
    rules: [
      {
        type: "required",
        message: "Please accept terms",
      },
    ],
  },
];

const validators = {
  required(value) {
    if (typeof value === "boolean") {
      return value ? null : "Required";
    }

    return value !== undefined && value !== null && value !== ""
      ? null
      : "Required";
  },

  regex(value, rule) {
    if (!value) return null;

    return rule.value.test(value) ? null : rule.message;
  },
};

function validateField(field, value) {
  if (!field.rules) return null;

  for (const rule of field.rules) {
    const validator = validators[rule.type];

    if (!validator) continue;

    const error = validator(value, rule);

    if (error) {
      return rule.message;
    }
  }

  return null;
}

function InputField({ field, value, error, onChange }) {
  switch (field.type) {
    case "text":
    case "email":
    case "number":
      return (
        <input
          type={field.type}
          value={value ?? ""}
          onChange={(e) => onChange(field.name, e.target.value)}
        />
      );

    case "checkbox":
      return (
        <input
          type="checkbox"
          checked={value || false}
          onChange={(e) => onChange(field.name, e.target.checked)}
        />
      );

    case "select":
      return (
        <select
          value={value ?? ""}
          onChange={(e) => onChange(field.name, e.target.value)}
        >
          <option value="">Select</option>

          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );

    default:
      return null;
  }
}

export default function DynamicForm() {
  const [values, setValues] = useState({});

  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    const field = schema.find((item) => item.name === name);

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(field, value),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    schema.forEach((field) => {
      newErrors[field.name] = validateField(field, values[field.name]);
    });

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some(Boolean);

    if (!hasErrors) {
      console.log(values);
      alert("Submitted");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
        width: 350,
      }}
    >
      {schema.map((field) => (
        <div key={field.name}>
          <label>{field.label}</label>

          <br />

          <InputField
            field={field}
            value={values[field.name]}
            error={errors[field.name]}
            onChange={handleChange}
          />

          {errors[field.name] && (
            <div
              style={{
                color: "red",
                fontSize: 12,
              }}
            >
              {errors[field.name]}
            </div>
          )}
        </div>
      ))}

      <button type="submit">Submit</button>

      <pre>{JSON.stringify(values, null, 2)}</pre>
    </form>
  );
}
