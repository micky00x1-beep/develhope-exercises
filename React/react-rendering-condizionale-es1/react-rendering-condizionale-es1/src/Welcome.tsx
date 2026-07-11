import Age from "./Age";
import Message from "./Message";

type WelcomeProps = {
  name: string;
  age: number;
};

function Welcome({ name, age }: WelcomeProps) {
  return (
    <div>
      <h2>Welcome, {name}!</h2>
      {age > 18 && <Age age={age} />}
      <Message age={age} />
    </div>
  );
}

export default Welcome;