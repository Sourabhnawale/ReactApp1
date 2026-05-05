import React from 'react';

function P3ItemList() {
  const items = ['Apple', 'Banana', 'Apricot','Cherry', 'Avocado'];
  const filterCondition = 'A';  // Only show items that start with "A"

  return (
    <div style={{width:'150px',margin:'auto'}}>
      <h1>Fruits</h1>
      <ul>
        {items
          .filter(item => item.startsWith(filterCondition))
          .map((item, index) => (
            <li key={index}>{item}</li>
          ))}
      </ul>
    </div>
  );
}

export default P3ItemList;
