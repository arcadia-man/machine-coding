import React, { useCallback, useEffect, useState } from "react";

const AutoSearch = () => {
  const [result, setResult] = useState([]);
  const [input, setInput] = useState("");
  const [focus, setFocus] = useState(false);
  const [cache, setCache] = useState({});

  const fetchData = useCallback(async (query) => {
    if (cache[query]) {
      setResult(cache[query]);
      return;
    }
    const data = await fetch('https://dummyjson.com/recipes/search?q=' + query);
    const jsonData = await data.json();
    setResult(jsonData?.recipes);
    setCache(pre => ({ ...pre, [query]: jsonData?.recipes }));
  }, [cache]);

  useEffect(() => {
    const timer = setTimeout(() => { fetchData(input); }, 400);
    return () => clearTimeout(timer);
  }, [input, fetchData])

  return (
    <div>
      <div>Auto search</div>
      <input
        className="auto-search"
        type="text"
        name="input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
      />
      {(result.length > 0 && focus) && <div className="sugg-search" >
        {result.map((element) => (<div key={element.id} > {element.name}</div>))}
      </div>}
    </div>
  )
};

export default AutoSearch;