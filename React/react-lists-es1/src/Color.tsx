interface ColorProps {
  name: string;
}

function Color({ name }: ColorProps) {
  return <li>{name}</li>;
}

export default Color;