import React from 'react';

function P2ItemList() {
  const items = ['Apple', 'Banana', 'Cherry', 'Date'];

  return (
    <div style={{ width: '150px', margin: 'auto', backgroundColor:'pink' }}>
      <h1>Fruits</h1>
      <ul>
        {
          items.map(
            (item, index) => (
              <li key={index}>{index} - {item}</li>
            )
          )
        }
      </ul>
    </div>
  );
}

export default P2ItemList;
