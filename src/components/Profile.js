import React from 'react'

const Profile = ({data, setFormData}) => {
  const { name, info, age, email } = data;
  
  return (
    <div
     style={{
        display: 'flex',
        flexDirection: 'column',
        width: "100px"
      }}
      >      
      Name: <input type='text' value={name} onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))} />
      Info: <input type='text' value={info} onChange={(e) => setFormData((prev) => ({ ...prev, info: e.target.value }))} />
      Age: <input type='number' value={age} onChange={(e) => setFormData((prev) => ({ ...prev, age: e.target.value }))} />
      Email: <input type='email' value={email} onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))} />
    </div>
  )
}

export default Profile