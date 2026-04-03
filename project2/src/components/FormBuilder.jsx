import { useState } from "react";
import FieldRenderer from "./FieldRenderer";

const FormBuilder = () => {
  const [fields, setFields] = useState([]);
  const [formData, setFormData] = useState({});

  
  const [label, setLabel] = useState("");
  const [type, setType] = useState("text");

  
  const addField = () => {
    if (!label) return;

    const newField = {
      label: label,
      type: type,
      name: label.toLowerCase().replace(/\s+/g, "")
    };

    setFields((prev) => [...prev, newField]);

    setLabel("");
    setType("text");
  };

  
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div>
      <h2>Form Builder</h2>

      
      <input
        placeholder="Field Label"
        value={label}
        onChange={(e) => setLabel(e.target.value)}
      />

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="text">Text</option>
        <option value="select">Select</option>
      </select>

      <button onClick={addField}>Add Field</button>

      <hr />

      
      <form>
        {fields.map((field, index) => (
          <FieldRenderer
            key={index}
            field={field}
            value={formData[field.name]}
            onChange={handleChange}
          />
        ))}
      </form>
    </div>
  );
};

export default FormBuilder;