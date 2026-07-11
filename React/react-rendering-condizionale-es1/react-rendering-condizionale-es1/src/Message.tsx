type MessageProps = {
  age: number;
};

function Message({ age }: MessageProps) {
  return (
    <p>
      {age > 18 ? "You are an adult!" : "You are very young!"}
    </p>
  );
}

export default Message;