import React, { useState } from 'react'

const Chips = () => {
  const [chipSet, setChipSet] = useState([]);
  const [currInput, setCurrInput] = useState("");

  function handleOnKeyDown(e) {
    if (e.key === "Enter") {
      if (!chipSet.includes(e.target.value)) {
        setChipSet(prev => [...prev, e.target.value]);
      }
      setCurrInput('')
    }
  }

  function handleSubmit(e, index) {
    setChipSet(chipSet.filter((ele, ind) => ind !== index))
  }

  return (
    <div style={{display: 'flex', flexDirection: 'column', maxWidth: "200px", margin: 'auto'}}>
      <input type='text' value={currInput} onChange={(e) => setCurrInput(e.target.value)} onKeyDown={(e) => handleOnKeyDown(e)} />
      <div style={{display: 'flex', border: '1px solid black', flexWrap: 'wrap'}}>
        {
          chipSet.map((ele, index) => (
            <div key={index} style={{ display: 'flex', flexDirection: 'row', margin: '10px'}}>
              {ele}
              <button onClick={e => handleSubmit(e, index)}> X </button>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Chips