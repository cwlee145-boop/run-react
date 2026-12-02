import React, { useEffect, useState } from 'react'

const Counter = () => {
  // logic
  // let num = 0;
  const [ num, setNum ] = useState(0)  //첫번째는 변수, 두번째는 함수
  const handleIncrease = () => {
    // num += 1; // num = num + 1
    setNum(num + 1)
    // console.log("Click!!", num)
  }
  const handleDecrease = () => {
    // num -= 1; // num = num - 1;
    setNum(num > 0 ? num - 1 : num)
    // console.log("Click!!", num)
  }
  
  // useEffect : state의 변경이 일어나면 실행할 로직
  useEffect(() => {
    // num이라는 sate의 변경이 일어날때마다 실행될 로직
    console.log(`값이 변경되었습니다: ${num}`)
  }, [num])
  // view
  return (
    <div style={{textAlign: "center"}}>
      <h1>{num}</h1>
      <div className='button-area'>
        <button type='button' onClick={handleIncrease}>+</button>
        <button type='button' onClick={handleDecrease}>-</button>
      </div>
    </div>
  )
}

export default Counter