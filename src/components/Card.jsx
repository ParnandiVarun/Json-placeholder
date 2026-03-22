export const Card = ({ item }) => {
  return (
    <div className="card">
      <h3>{item.name || item.title}</h3>
      <p>{item.email || item.body}</p>
    </div>
  );
};
