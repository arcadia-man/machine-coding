import React, { useState, useMemo } from 'react';
import ChildComponent from './ChildComponent';


const UseMemoHook = () => {
  const [counter, setCounter] = useState(0);
  const [data, setData] = useState(true)
  // intentionally only re-memoize when `data` changes — counter updates are handled inside the component
  const memoizedChild = useMemo(() => <ChildComponent data={data} counter={counter} />, [data]); // eslint-disable-line react-hooks/exhaustive-deps

  function handleCounter() {
    setCounter(counter + 1)
    if (counter % 10 === 0) {
      setData(!data)
    }
  }

  return (
    <div>
      <h2> UseMemo Hook</h2>
      <p> We have two variables: data and counter, where the child component is expensive. The child
        should only be updated when data changes, and data will change when counter is a multiple of 10.
        When we pass a constant as a dependency to the child, the component doesn't reload because of React's optimizations.
      </p>
      {/* <ChildComponent data={data} counter={counter} /> */}
      {memoizedChild}
      <button onClick={() => handleCounter()}>Increase Counter: {counter}</button>
    </div>
  );
};

export default UseMemoHook;