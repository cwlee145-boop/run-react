import React from 'react'

const GameCard = () => {
  // logic
  const username = "LCW"

  /**
   * 코드 컨벤션
   * my data
   * - camelCase: myData
   * - snake-case: my-data (html)
   * - pascalCase: MyData
   */
  // view
  return (
    <div className='game-card'>
      <h2>{username}</h2>
      <p>Lv.3</p>
      <p>✨스타 등급</p>
    </div>
  )
}

export default GameCard