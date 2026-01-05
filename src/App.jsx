import { useState, useRef, useEffect } from 'react';
//import { createRoot } from 'react-dom/client';
//import './App.css';

function App() {
  const [inputValue, setInputValue] = useState('');
  const count = useRef(0);

  useEffect(() => {
    count.current = count.current + 1;
  });
  return (
    <>
      <p>waaw wats thaaaaaaaaaaaaat</p>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
        }}
      />
      <h1>render count : {count.current}</h1>
    </>
  );
}
export default App;
