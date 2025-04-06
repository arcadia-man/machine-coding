import React, { createContext, useContext, useState } from 'react';

const ToastContext = createContext();

const ToastContexProvider = ({ children }) => {
  const [toast, setToast] = useState([]);

  const showToast = (type, message) => {
    setToast((prev) => [...prev, { type, message }]);

    // Automatically remove the toast after 5 seconds
    setTimeout(() => {
      setToast((prev) => prev.slice(1)); // Remove the first toast
    }, 5000);
  };

  return (
    <ToastContext.Provider value={{ toast, showToast }}>
      {children}
      <div className="toast-container">
        {toast.map((t, index) => (
          <div key={index} className={`toast ${t.type}`}>
            {t.message}
          </div>
        ))}
      </div>

    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);

export default ToastContexProvider;
