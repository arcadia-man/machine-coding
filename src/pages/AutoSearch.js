import React, { useEffect, useState } from "react";

const AutoSearch = () => {
  const [result, setResult] = useState([]);
  const [input, setInput] = useState("");
  const [focus, setFocus] = useState(false);
  const [cache, setCache] = useState({});

  const fetchData = async (input) => {
    if (cache[input]) {
      console.log(input)
      setResult(cache[input]);
      return;
    }
    console.log(input)
    const data = await fetch('https://dummyjson.com/recipes/search?q=' + input);
    const jsonData = await data.json();
    setResult(jsonData?.recipes)
    setCache(pre => ({ ...pre, [input]: jsonData?.recipes }))
  }

  useEffect(() => {

    const timer = setTimeout(() => { fetchData(input); }, 400);

    return () => (
      clearTimeout(timer)
    )
  }, [input])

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