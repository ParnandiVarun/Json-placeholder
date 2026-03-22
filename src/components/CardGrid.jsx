import { Card } from "./Card";

export const CardGrid = ({ data }) => {
  return (
    <div className="grid">
      {data.map((item) => (
        <Card key={item.id} item={item} />
      ))}
    </div>
  );
};
