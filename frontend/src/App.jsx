import { useEffect, useState } from "react";

export default function App() {
  const [message, setMessage] = useState("");
  const [count, setCount] = useState(-1);

  useEffect(() => {
    fetch("/api/hello")
      .then(res => res.json())
      .then(data => {
          setMessage(data.Message)
          setCount(data.Count)
      } );
  }, []);

  return <div><h1>{message}</h1><p>count: {count}</p> </div>;
}
