import { useState } from "react";

export function useForm(initial) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  // Returns true when there are no errors.
  function check(validate) {
    const found = validate(values);
    setErrors(found);
    return Object.keys(found).length === 0;
  }

  const bind = (name) => ({ name, value: values[name], error: errors[name], onChange: handleChange });

  return { values, setValues, bind, check };
}
