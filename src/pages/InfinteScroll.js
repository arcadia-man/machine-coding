import React, { useContext, useEffect } from 'react'
import { GlobalContext } from '../contexts/GlobalContextProvider'

const InfinteScroll = () => {
  const { data, loading, hasMore, setpage } = useContext(GlobalContext);

  const handleScroll = () => {
    const bottom = (document.documentElement.scrollHeight - window.innerHeight - window.scrollY) < 1;
    console.log(document.documentElement.scrollHeight, window.innerHeight, window.scrollY, bottom, hasMore, !loading)
    console.log("scorll");
    if (bottom && hasMore && !loading) {
      setpage(prev => prev + 1)
    }
  }


  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <div>
      <div>
        {
          data.map((ele, index) => (
            <div key={index} style={{
              border: "1px solid black",
              padding: "10px",
              borderRadius: "4px",
              marginLeft: "auto",
              marginRight: "auto",
              marginTop: "10px",
              width: "500px"
            }}>
              {ele.value}
            </div>
          ))
        }
      </div>
      {loading && <p>Loading...</p>}
      {!hasMore && <p>No more data to load.</p>}
    </div>
  )
}

export default InfinteScroll