import React, { createContext, useCallback, useEffect, useState } from 'react'
export const GlobalContext = createContext();


const GlobalContextProvider = ({ children }) => {
  const [page, setpage] = useState(1);
  const [offset] = useState(30);
  const [data, setdata] = useState([]);
  const maxavldata = 100;
  const [loading, setloading] = useState(false);
  const [hasMore, sethasMore] = useState(true);

  const mockApi = useCallback(() => {
    setloading(true);
    setTimeout(() => {
      let start = (page - 1) * offset;
      let end = start + offset - 1;
      let array = [];
      for (let index = start; index <= end && index < maxavldata; index++) {
        array.push({
          id: index,
          value: `Value For ${index + 1} Element`
        });
        if (maxavldata - 1 === index) {
          sethasMore(false);
        }
      }
      setdata(prev => ([...prev, ...array]));
      setloading(false);
    }, 1000);
  }, [page, offset]);

  useEffect(() => {
    mockApi();
  }, [mockApi]);

  return (
    <GlobalContext.Provider value={{
      mockApi, setpage, page, offset, data, loading, hasMore
    }}> {children}
    </GlobalContext.Provider>
  )
}

export default GlobalContextProvider