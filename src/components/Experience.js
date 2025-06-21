import React, { useEffect } from 'react'

const Experience = ({ data, setFormData }) => {
  const { college, company, years } = data;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: "100px"
      }}
    >
      College: <input type='text' value={college} onChange={(e) => setFormData((prev) => ({ ...prev, college: e.target.value }))} />
      Company: <input type='text' value={company} onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))} />
      Years: <input type='number' value={years} onChange={(e) => setFormData((prev) => ({ ...prev, years: e.target.value }))} />
    </div>
  )
}

export default Experience