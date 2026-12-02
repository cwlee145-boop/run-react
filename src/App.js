import Counter from "./component/Counter";
import GameCard from "./component/GameCard";
import Greeting from "./component/Greeting";

function App() {
  // logic
  const handleDuo = (data1, data2) => {
    console.log(`${data1}님(${data2} 등급)에게 듀오 신청을 보냈어요!`);
  };
  // view
  return (
    <div className="App">
      <GameCard
        playerName={"리센느"}
        level={25}
        tierName={"✨ 골드"}
        tier={"gold"}
        onDuo={handleDuo}
      />
      <GameCard
        playerName={"아이브"}
        level={20}
        tierName={"✨ 실버"}
        tier={"silver"}
        onDuo={handleDuo}
      />
      <GameCard
        playerName={"블랙핑크"}
        level={15}
        tierName={"✨ 다이아몬드"}
        tier={"diamond"}
        onDuo={handleDuo}
      />
      <GameCard
        playerName={"페이커"}
        level={100}
        tierName={"✨ 챌린저"}
        tier={"challenger"}
        onDuo={handleDuo}
      />
      <Greeting />
      <Counter />
    </div>
  );
}

export default App;
