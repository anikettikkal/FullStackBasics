
import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("/api/jokes")
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      })
  }, []);

  return (
    <>
      <h1>Aniket Tikkal</h1>
      <h1>{data.length}</h1>

      {data.map((joke) => (
        <div key={joke.id}>
          <div>{joke.id}</div>
          <div>{joke.title}</div>
          <div>{joke.actualJoke}</div>
        </div>
      ))}
    </>
  )
}

export default App
