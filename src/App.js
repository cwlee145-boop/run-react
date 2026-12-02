import Counter from "./component/Counter";
import GameCard from "./component/GameCard";
import Greeting from "./component/Greeting";

function App() {
  return (
    <div className="App">
      <GameCard />
      <GameCard />
      <GameCard />
      <GameCard />
      <Greeting />
      <Counter />
    </div>
  );
}

export default App;
