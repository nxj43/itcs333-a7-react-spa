import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault(); 

    if (name.trim() === '') {
      setMessage('Please enter a name.');
      return;
    }

    onAdd(name.trim());
    setName('');
    setMessage('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name: </label>
      <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Add</button>
      {message && <p>{message}</p>}
    </form>
  );
}
