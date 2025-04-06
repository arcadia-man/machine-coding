import React, { useState } from 'react'
import { useToast } from '../contexts/ToastContexProvider';

const PasswordChecker = () => {
  const [input, setinput] = useState("");
  const { showToast } = useToast();
  
  const validatePassword = (password) => {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;  // Uppercase letter
    if (/[a-z]/.test(password)) score++;  // Lowercase letter
    if (/[0-9]/.test(password)) score++;  // Number
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;  // Special character

    // Categorize strength based on score
    if (score === 5) {
      return { message: 'Password is strong', type: 'info' }; // Green (info)
    } else if (score === 4) {
      return { message: 'Password is average', type: 'warning' }; // Yellow (warn)
    } else {
      return { message: 'Password is weak', type: 'error' }; // Red (error)
    }
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validatePassword(input)
    showToast(validation.type, validation.message);
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type='text' value={input} onChange={(e) => setinput(e.target.value)}></input>
        <button>Submit</button>
      </form>

    </div>
  )
}

export default PasswordChecker