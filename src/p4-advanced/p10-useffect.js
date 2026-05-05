import React, { useState, useEffect } from 'react';

// In development mode, React's Strict Mode intentionally double invokes 
// certain lifecycle methods, like useEffect,  
// to ensure proper handling of side effects.
// Do comment strict monde in main.js

const P10UseEffectHook = () => {

  const [count, setCount] = useState(0);
  const [name, setName] = useState('John');

  // 1. useEffect with an empty array [] (runs once after the initial render)
  useEffect(() => {
    console.log('useEffect with [] (runs once on mount)');
  }, []);  // Empty dependency array

  // 2. useEffect with an array containing one item [count] (runs when `count` changes)
  useEffect(() => {
    console.log(`useEffect with [count] (runs when count changes): Count is ${count}`);
  }, [count]);  // Runs when `count` changes

  // 3. useEffect with an array containing multiple items [count, name] (runs when either `count` or `name` changes)
  useEffect(() => {
    console.log(`useEffect with [count, name] (runs when count or name changes): Count is ${count}, Name is ${name}`);
  }, [count, name]);  // Runs when `count` or `name` changes

  return (
    <div>
      <h1>useEffect Hook Example</h1>
      <p>Count: {count}</p>
      <p>Name: {name}</p>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <button onClick={() => setName(name === 'John' ? 'Jane' : 'John')}>Toggle Name</button>
    </div>
  );
};

export default P10UseEffectHook;
