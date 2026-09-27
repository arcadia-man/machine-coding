import React, { useState } from 'react';
import Profile from './Profile';
import Experience from './Experience';

const TabForm = () => {
  const [formComp] = useState([
    {
      name: "Profile",
      component: Profile
    },
    {
      name: "Experience",
      component: Experience
    }
  ]);

  const [formData, setFormData] = useState({
    college: "WBUTC",
    company: "",
    years: '',
    name: "",
    info: "",
    age: '',
    email: ""
  });
  const [currTab, setCurrTab] = useState(0);
  const CurrentTab = formComp[currTab].component;

  function handleSubmit() {
    console.log(formData)
  }
  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'row' }}>
        {
          formComp.map((ele, index) => (
            <button key={index} style={{ margin: '5px', border: '1px solid black', padding: '2px' }}
              onClick={() => setCurrTab(index)}>
              {ele.name}
            </button>
          ))
        }

      </div>
      {<CurrentTab data={formData} setFormData={setFormData} />}
      <button onClick={handleSubmit}> Sbumit</button>
    </div>
  )
}

export default TabForm