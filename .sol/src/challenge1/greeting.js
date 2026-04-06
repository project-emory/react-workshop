function greeting() {
  const name = "Alice";
  const age = 20;
  const isAdult = age >= 18;

  const div = document.createElement("div");
  div.className = "card";
  div.innerHTML = `
    <h1>Hello, ${name}</h1>
    <p>${isAdult ? "Adult" : "Minor"}</p>
  `;

  document.getElementById("root").appendChild(div);
}
