import React from "react";
import UseStateHook from "../components/UseStateHook";
import UseEffectHook from "../components/UseEffectHook";
import UseMemoHook from "../components/UseMemoHook";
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