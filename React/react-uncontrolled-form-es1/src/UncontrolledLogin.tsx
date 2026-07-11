function UncontrolledLogin() {
  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    console.log("Email:", formData.get("email"));
    console.log("Password:", formData.get("password"));
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        name="email"
        placeholder="Email"
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
      />

      <button type="submit">
        Login
      </button>
    </form>
  );
}

export default UncontrolledLogin;