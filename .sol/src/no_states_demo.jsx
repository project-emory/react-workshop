export function Counter() {
  let count = 0;

  return (
    <div>
      <p>{count}</p>
      <button
        onClick={() => {
          count++;
        }}
      >
        Add
      </button>
    </div>
  );
}
