import { useState, useEffect } from 'react'
import './App.css'

function Card({title}){
  const [count, setCount] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);
  useEffect(() => {
    console.log(`Card "${title}" has been liked: ${hasLiked}.`);
  },)

  return (
    <div className="card" onClick={() => setCount(count+1)}>
    <h2>{title} <br/>{count}</h2>
    <button onClick={()=> setHasLiked(true)}>
      {hasLiked ? "❤️" : "🤍"}
    </button>
    </div>
  )
}

function App() {
  return (
    <div className = "card-container">
      <Card title="Card 1"/>
      <Card title="Card 2"/>
      <Card title="Card 3"/>

    </div>
  )
}

export default App;
