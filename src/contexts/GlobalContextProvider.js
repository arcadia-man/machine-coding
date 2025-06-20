import React, { createContext, useEffect, useState } from 'react'
export const GlobalContext = createContext();


const GlobalContextProvider = ({ children }) => {
  const [page, setpage] = useState(1);
  const [offset, setoffset] = useState(30);
  const [data, setdata] = useState([]);
  const [maxavldata, setmaxavldata] = useState(100);
  const [loading, setloading] = useState(false);
  const [hasMore, sethasMore] = useState(true)

  const mockApi = async () => {
    // if I wnat to data in array  for the first page 0 - 30
    // start = (page-1 * 30)   
    // end = start + offset - 1
    // for page 1 - > 0 to 29
    // for page 2 -> 30 to 59
    setloading(true)
    setTimeout(() => {
      let start = (page - 1) * offset;
      let end = start + offset - 1;
      let array = []
      for (let index = start; index <= end && index < maxavldata; index++) {
        array.push({
          id: index,
          value: `Value For ${index + 1} Element`
        })
        if (maxavldata - 1 === index) {
          console.log("Setting jhas");
          sethasMore(prev => false)
        }
      }
      setdata(prev => ([...prev, ...array]))
      setloading(false)
    }, 1000);
  }

  useEffect(() => {
    mockApi()
  }, [page])

  return (
    <GlobalContext.Provider value={{
      mockApi, setoffset, setpage, page, offset, data, loading, hasMore
    }}> {children}
    </GlobalContext.Provider>
  )
}

export default GlobalContextProvider