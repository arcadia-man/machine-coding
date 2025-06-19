import React, { useState } from 'react'

const DynamicForm = () => {
  const [formData, setFormData] = useState({});

  const schema = {
    fields: [
      {
        label: "Name",
        name: "name",
        type: "text",
        required: true
      },
      {
        label: "Email",
        name: "email",
        type: "email",
        required: true
      },
      {
        label: "Age",
        name: "age",
        type: "number",
        required: false
      },
      {
        label: "Subscribe",
        name: "subscribe",
        type: "checkbox",
        required: false
      }
    ]
  };
  
  
  
  const handleOnChange = (e, name) => {
    e.preventDefault();
    setFormData((prev) => ({ ...prev, [name]: e.target.value }))
  }

  function renderDyamicInputs(fields, index) {
    return (
      <div key={index} style={{ display: "flex", justifyContent: "space-between", margin: "auto", width: "40%" }}>
        <label>{fields.label} : </label>
        <input
          type={fields.type}
          name={fields.name}
          required={fields.required}
          onChange={(e) => handleOnChange(e, fields.name)}
        >
        </input>
      </div>
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  }

  return (
    <div>
      <h2> DynamicForm</h2>
      <form onSubmit={(e) => handleSubmit(e)}>
        {schema.fields.map((_, index) => renderDyamicInputs(_, index))}
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default DynamicForm