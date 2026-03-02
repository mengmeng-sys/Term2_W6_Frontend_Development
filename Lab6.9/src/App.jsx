import { useState } from 'react';

function App() {
  /*Read from local storage for Item*/
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('items');
    if (saved) {
      return JSON.parse(saved);
    } else {
      return [];
    }
  });

  const [inputValue, setInputValue] = useState('');

  // YOUR deleteItem function (unchanged)
  const deleteItem = (id) => {
    // Step 1: Remove the item by filtering it out
    const updatedItems = items.filter(item => item.id !== id);
    // Step 2: Update state with the new array
    setItems(updatedItems);
    // Step 3: Save the new array to localStorage
    localStorage.setItem('items', JSON.stringify(updatedItems));
  };


  // ADD item
const addItem = () => {
  if (inputValue.trim() === '') return;

  const newItem = {
    id: items.length + 1,  //  1, 2, 3, 4...
    name: inputValue
  };

  const updatedItems = [...items, newItem];
  setItems(updatedItems);
  localStorage.setItem('items', JSON.stringify(updatedItems));
  setInputValue('');
};




  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>My Item List</h2>

      {/* Input */}
      <div>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter item..."
          style={{ padding: '8px', marginRight: '8px', width: '70%' }}
        />
        <button onClick={addItem} style={{ padding: '8px 12px' }}>
          Add
        </button>
      </div>


      <ul style={{ marginTop: '20px', listStyle: 'none', padding: 0 }}>
        {items.length === 0 && <p>No items yet.</p>}

        {items.map(item => (
          <li
            key={item.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '8px',
              marginBottom: '8px',
              border: '1px solid #ccc',
              borderRadius: '4px'
            }}
          >
            <span>{item.name}</span>
            <button onClick={() => deleteItem(item.id)} style={{ color: 'red', cursor: 'pointer' }}            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
