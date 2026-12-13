
import React, { useState } from "react";
import "./App.css";
function App() {
  const [question, setquestion] = useState(1);
  const [score, setscore] = useState(0);
  const [score1, setscore1] = useState(0);
  const [showScore, setshowScore] = useState(false);

  return (
    <div className="container">
      <h2>QUIZ CONTEST</h2>
       <h4>Play Quiz..Test your Knowledge</h4>
      {question === 1 ? (
        <div key="1">
          <h3>Question 1</h3>
          <p>Who is Chief Minister of Tamil Nadu?</p>

          <input type="radio" name="q1" onChange={() => setscore(1)} /> Joseph Vijay<br />
           <input type="radio" name="q1" onChange={() => setscore(0)} /> Rishika<br />
           <input type="radio" name="q1" onChange={() => setscore(0)} /> Shivan<br />

            <button onClick={() => setquestion(2)}>Next</button>
        </div>
      ) 
      : (
        <div key="2">
          <h3>Question 2</h3>
          <p>What is the capital city of France?</p>

            <input type="radio" name="q2" onChange={() => setscore1(1)} /> Paris<br />
             <input type="radio" name="q2" onChange={() => setscore1(0)} /> Rome<br />
           <input type="radio" name="q2" onChange={() => setscore1(0)} />Italy<br />

             <button onClick={() => setshowScore(true)}>Submit</button>

          {showScore && <h3>Your Score: {score + score1}/2</h3>}
        </div>
      )}
    </div>
  );}
export default App;
