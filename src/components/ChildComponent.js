import React, { useEffect } from 'react'

const ChildComponent = ({ data, counter }) => {

  useEffect(() => {
    console.log("Expensive chaild calculation running...");
    for (let index = 0; index < 100000000; index++) {
      // let p = index;
    }
  }, [data, counter])

  return (
    <div>ChildComponent rendring {data} {counter}</div>
  )
}

export default ChildComponent;