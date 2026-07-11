type AgeProps = {
  age: number;
};

function Age({ age }: AgeProps) {
  return <p>Your age is {age}.</p>;
}

export default Age;