import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment } from '../store/slices/counter';

const CounterRedux = () => {
  // holds all the value
  const state = useSelector((state) => state.counter);
  const desptch = useDispatch();
  
  function handleDecrement(){
    desptch(decrement(state));
  }
  function handleIncrement(){
    desptch(increment(state));
  }
  
  return (
    <div>
      <h1> Counter </h1>
      <button onClick={handleDecrement}> - </button>
      {state.value}
      <button onClick={handleIncrement}> + </button>
    </div>
  )
}

export default CounterRedux;