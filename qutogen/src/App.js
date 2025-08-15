import React, { useState ,useEffect } from 'react';
import './App.css'
const App = () => {
  
  const [quto , setquto] = useState('')

  const fetchgen = async () => {
    const url = 'https://api.adviceslip.com/advice';
    
    try {
      const response = await fetch(url);
      const result = await response.json();
      
      setquto(result.slip.advice);
      
    }
      catch(error) {
      console.log(error);
    }
  };

  return (
    <div className='app-container' >
       <h1>{quto}</h1>
      <button type='submit' onClick={fetchgen}>GET QUTO</button>
    </div>
  );
};

export default App;
