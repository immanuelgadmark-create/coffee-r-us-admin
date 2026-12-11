import { useId, useRef, useState } from "react";
import useCoffee from "../hooks/useCoffee";

const EMPTY_FORM = { name: "", description: "", origin: "", price: "" };

const FIELDS = [
  { name: "name", label: "Coffee Name", type: "text" },
  { name: "description", label: "Description", type: "text" },
  { name: "origin", label: "Origin", type: "text" },
  { name: "price", label: "Price", type: "number" },
];

// Returns an object such as { name: "Name is required" }.
// An empty object means the form is valid.
function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required";
  if (!values.description.trim()) errors.description = "Description is required";
  if (!values.origin.trim()) errors.origin = "Origin is required";
  const price = Number(values.price);
  if (values.price === "" || Number.isNaN(price) || price <= 0) {
    errors.price = "Enter a price greater than 0";
  }
  return errors;
}

export default function CoffeeForm() {
  const { addCoffee } = useCoffee();
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const firstFieldRef = useRef(null); // used to put the cursor back after submit
  const baseId = useId(); // unique prefix so labels and inputs always match

  // One handler for every field: the input's name tells us which value to change.
  function handleChange(event) {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    setStatus("");

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return; // show errors, send nothing

    try {
      await addCoffee({
        name: values.name.trim(),
        description: values.description.trim(),
        origin: values.origin.trim(),
        price: Number(values.price), // inputs give strings; the API wants a number
      });
      setValues(EMPTY_FORM);
      setStatus("Product added!");
      firstFieldRef.current?.focus();
    } catch (err) {
      setStatus(err.message);
    }
  }

  return (
    <form className="admin-form" onSubmit={handleSubmit} noValidate aria-label="Add product">
      {FIELDS.map((field, index) => {
        const id = `${baseId}-${field.name}`;
        const message = errors[field.name];
        return (
          <div key={field.name} className="field">
            <label htmlFor={id}>{field.label}</label>
            <input
              id={id}
              name={field.name}
              type={field.type}
              step={field.type === "number" ? "0.01" : undefined}
              value={values[field.name]}
              onChange={handleChange}
              ref={index === 0 ? firstFieldRef : undefined}
              aria-invalid={message ? "true" : "false"}
              aria-describedby={message ? `${id}-error` : undefined}
            />
            {message && (
              <p id={`${id}-error`} className="error" role="alert">
                {message}
              </p>
            )}
          </div>
        );
      })}
      <button type="submit">Submit</button>
      {status && <p role="status">{status}</p>}
    </form>
  );
}
