import "./Main.css";

function Main() {

  const handleClick = () => {
    alert("Кнопка працює!");
  };

  return (
    <main className="main">
      <h1>Ласкаво просимо!</h1>
      <p>Це мій перший React застосунок.</p>
      <button className="btn" onClick={handleClick}>
        Натисни мене
      </button>
    </main>
  );
}

export default Main;