import Color from "./Color";

interface Item {
  id: number;
  name: string;
}

interface ColorsProps {
  items: Item[];
}

function Colors({ items }: ColorsProps) {
  return (
    <ul>
      {items.map((item) => (
        <Color
          key={item.id}
          name={item.name}
        />
      ))}
    </ul>
  );
}

export default Colors;