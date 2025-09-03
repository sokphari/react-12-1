import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const handleClick = (e) => {
    e.preventDefault();
    alert(`Please typing on me ${name}`);
    setName(""); // Clear input after submit
  };

  return (
    <>
    <center>
       <h1 style={{ color: "blue" }}>hello React.js</h1>
      <form onSubmit={handleClick}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your name..."
        />
        <button type="submit">Submit</button>
      </form>
      <div>
        <strong>You are typing:</strong> <span>{name}</span>
      </div>
    </center>
    </>
  );
}

export default App;