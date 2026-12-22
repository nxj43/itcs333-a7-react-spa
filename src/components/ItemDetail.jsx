export default function ItemDetail({ item, onBack }) {
  return (
    <div>
      <h2>{item.name}</h2>
      <p>ID: {item.id}</p>
      {/* Items added from the form have no price */}
      {item.price !== undefined && <p>Price: ${item.price}</p>}
      <button onClick={onBack}>Back</button>
    </div>
  );
}
