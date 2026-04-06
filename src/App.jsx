import { Greeting } from "./challenge1/Greeting.jsx";
import { LikeCard } from "./challenge2/LikeCard";
import { Counter } from "./states_demo.jsx";

export default function App() {
  return (
    <div>
      {/* <h2>Greeting Component</h2>
      <Greeting name="Alice" age={20} />
      <Greeting name="Bob" age={15} /> */}

      <h2>Counter Component</h2>
      <Counter />

      <h2>Challenge</h2>
      <LikeCard
        title="My First Post"
        description="This is my first React post!"
      />
      <LikeCard
        title="My Second Post"
        description="Getting the hang of React."
      />
    </div>
  );
}
