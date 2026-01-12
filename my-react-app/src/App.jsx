import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Exam1 from './components/exam1'
import Exam2 from './components/Exam2'
import Exam6 from './components/Exam6'
import Exam7 from './components/Exam7'
import TodoList from './components/TodoList'

function App() {
  // 상태(State) => 필요없으면 지워도 ok (컴퍼넌트에 반드시 상태가 있어야 하는 것은 아님)
  // useState(초기값) : hook, 상태형 컴퍼넌트(도구)
  //const [count, setCount] = useState(0)
  const [showExam, setShowExam] = useState(true);

  return (
    // JS 단일 주석
    // <></> : fragment (html 역할 X) => 이 안에서는 jsx
    /* JS 범위 주석 */

    <>
      {/* JSX용 주석 */}
      {/* <h1>화면에 띄우고 싶은 건 여기 App.jsx에서 만들고 index.html이랑 main.jsx는 건들지 마!</h1> */}
      {/* <button onClick={() => setShowExam(!showExam)}>클릭</button> */}
      {/* {showExam && <Exam2 mihyun="hello" test="world" />} */}
      {/* 조건부 렌더링 : 조건에 따라 렌더링
        => && 앞에 showExam이 true이면 Exam1 렌더링, false이면 렌더링 X */}
      
      <TodoList />
    </>


  )
}

export default App



