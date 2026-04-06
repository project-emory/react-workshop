function handleChange(event) {
  console.log(event.target.value);
}

return <input onChange={handleChange} />;
