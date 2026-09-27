import React from "react";
import UseStateHook from "./UseStateHook";
import UseEffectHook from "./UseEffectHook";
import UseMemoHook from "./UseMemoHook";
const Hooks = () => {

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "20px",
      }}>
      <UseStateHook />
      <UseEffectHook />
      <UseMemoHook />
    </div>
  )
}
export default Hooks;