export function Greeting() {
  const name = "Alice";
  const age = 20;
  const isAdult = age >= 18;

  return (
    <div className="card">
      <h1>Hello, {name}</h1>
      <p>{isAdult ? "Adult" : "Minor"}</p>
    </div>
  );
}
