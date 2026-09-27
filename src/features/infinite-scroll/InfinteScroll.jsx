import React, { useCallback, useContext, useEffect } from 'react'
import { GlobalContext } from './GlobalContextProvider'

const InfinteScroll = () => {
  const { data, loading, hasMore, setpage } = useContext(GlobalContext);

  const handleScroll = useCallback(() => {
    const bottom = (document.documentElement.scrollHeight - window.innerHeight - window.scrollY) < 1;
    if (bottom && hasMore && !loading) {
      setpage(prev => prev + 1);
    }
  }, [hasMore, loading, setpage]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    }
  }, [handleScroll]);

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