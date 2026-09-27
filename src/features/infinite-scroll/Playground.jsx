import React, { useCallback, useEffect, useState } from 'react'

const Playground = () => {
  const [data, setdata] = useState([]);
  const [page, setPage] = useState(0);
  const offset = 30;

  const mockApi = useCallback(() => {
    setTimeout(() => {
      let arr = [];
      let start = page * offset;
      let end = start + offset - 1;
      for (let index = start; index <= end; index++) {
        arr.push({ id: index, value: `Value of element ${index}` });
      }
      setdata(prev => [...prev, ...arr]);
    }, 1000);
  }, [page, offset]);

  useEffect(() => {
    mockApi();
  }, [mockApi]);

  const handlescroll = useCallback(() => {
    const check = (window.document.documentElement.scrollHeight - window.innerHeight - window.scrollY) < 0.5;
    if (check) {
      setPage(prev => prev + 1);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handlescroll);
    return () => {
      window.removeEventListener('scroll', handlescroll);
    }
  }, [handlescroll])

  return (
    <div>
      <h1> Playground</h1>

      <div>
        {
          data.map((ele, index) => (
            <div key={index}>
              {ele.value}
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Playground