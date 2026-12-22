import { useState, useEffect } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/items')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Request failed');
        }
        return response.json();
      })
      .then((data) => setItems(data))
      .catch(() => setError('Error: could not load the items.'))
      .finally(() => setLoading(false));
  }, []);

  function addItem(name) {
    fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Request failed');
        }
        return response.json();
      })
      .then((newItem) => {
        setItems((oldItems) => [...oldItems, newItem]);
        setError('');
      })
      .catch(() => setError('Error: could not add the item.'));
  }

  if (loading) {
    return <p>Loading...</p>;
  }

  if (selectedItem) {
    return <ItemDetail item={selectedItem} onBack={() => setSelectedItem(null)} />;
  }

  return (
    <div>
      <h1>Items</h1>
      {error && <p>{error}</p>}
      <ItemList items={items} onSelect={setSelectedItem} />
      <AddItemForm onAdd={addItem} />
    </div>
  );
}
