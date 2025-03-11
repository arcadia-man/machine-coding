import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ 
      width : "300px",
      margin : "auto"}} >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "250px",
          height: "100px",
          padding: "20px",
          borderRadius: "20px",
          background: "linear-gradient(135deg,rgb(214, 186, 193),rgb(204, 204, 204))", // Bold red-orange gradient
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.18)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "2px solid rgba(255, 255, 255, 0.32)",
          textAlign: "center",
        }}
      >
        <button
          onClick={() => setCount(count - 1)}
          style={{
            width: "300px",
            padding: "15px",
            fontSize: "30px",
            fontWeight: "bold",
            border: "none",
            borderRadius: "10px",
            background: "rgba(105, 69, 69, 0.7)",
            color: "white",
            cursor: "pointer",
            transition: "0.3s",
            boxShadow: "0 5px 10px rgba(81, 27, 27, 0.5)",
          }}
          onMouseEnter={(e) => (e.target.style.background = "rgba(0, 0, 0, 0.13)")}
          onMouseLeave={(e) => (e.target.style.background = "rgba(105, 69, 69, 0.7)")}
        >
          -
        </button>

        <span
          style={{
            margin: "0 20px",
            fontSize: "30px",
            fontWeight: "bold",
            color: "white",
            textShadow: "0 5px 15px rgba(0,0,0,0.8)",
          }}
        >
          {count}
        </span>

        <button
          onClick={() => setCount(count - 1)}
          style={{
            width: "300px",
            padding: "15px",
            fontSize: "30px",
            fontWeight: "bold",
            border: "none",
            borderRadius: "10px",
            background: "rgba(105, 69, 69, 0.7)",
            color: "white",
            cursor: "pointer",
            transition: "0.3s",
            boxShadow: "0 5px 10px rgba(81, 27, 27, 0.5)",
          }}
          onMouseEnter={(e) => (e.target.style.background = "rgba(0, 0, 0, 0.13)")}
          onMouseLeave={(e) => (e.target.style.background = "rgba(105, 69, 69, 0.7)")}
        >
          +
        </button>
      </div>
    </div>
  );
};

export default Counter;
