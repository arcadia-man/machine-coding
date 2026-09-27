import React, { useState } from 'react'

const UseStateHook = () => {
  const [state, setState] = useState(0)

  const incStateSync = () => {
    setState(state => state + 1);
    setState(state => state + 1);
  }

  const decStateSync = () => {
    setState(state => state - 1);
    setState(state => state - 1);
  }
  const incState = () => {
    setState(state + 1);
    setState(state + 1);
  }

  const decState = () => {
    setState(state - 1);
    setState(state - 1);
  }

  return (
    <div >
      <h2>UseState Hook</h2>
      <p>
      useState is a hook that allows you to add state to functional components. It returns an array with two elements: 
      the current state value and a function to update it. This hook triggers a re-render whenever the state value is updated.
      Set function is async but we can make it sync by using previous value.
      </p>
      <div>
        <h3>Synchronous State Update</h3>
        <button onClick={decStateSync}> - </button>
        <span> {state}</span>
        <button onClick={incStateSync}> + </button>
      </div>

      <div>
        <h3>Asynchronous State Update</h3>
        <button onClick={decState}> - </button>
        <span> {state}</span>
        <button onClick={incState}> + </button>
      </div>
    </div>
  )
}

export default UseStateHook