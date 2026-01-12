import { useEffect, useState } from "react";

// 함수형 컴퍼넌트 예제 (JS와 흡사)
const Exam2 = (props) => {
              // 또는 props를 해체해서 {mihyun} / {test} / {mihyun, test}와 같은 식으로 가져올 수 있음
  // 상태 정의
  const [count, setCount] = useState(0);

  // useEffect() : 함수형 컴퍼넌트에서 렌더링 이후 실행되는 코드(부수효과)를 작성할 때 사용하는 hook
  // => 클래스형 컴퍼넌트의 componentDidMount, componentDidUpdate, componentWillUnmount와 같은 기능 사용 가능
  useEffect(() => {

    // 이 안에 들어오는 코드는 컴퍼넌트가 렌더링된 이후에 실행(부수효과 == side effect)
    console.log("마운트 완료 또는 업데이트 됨");
    // componentDidMount , componentDidUpdate 기능

    return () => {

      // clean-up 코드 : Unmount시 실행 (componentWillUnmount 기능)
      console.log("언마운트 됨");
    }

  }, [count]); // 의존성 배열
  // 경우 1) 의존성 배열 작성이 아예 없는 경우
  //        : 해당 컴퍼넌트가 리렌더링될 때 마다 매번 실행(무분별한 렌더링으로 성능 저하 우려)
  // 경우 2) 빈 배열로 작성된 경우
  //        : 마운트 시 1 회 실행 & 언마운트 시 return 구문 1 회 실행
  // 경우 3) 배열에 값이 작성된 경우
  //        : 배열에 있는 값이 변경될 때 마다 아래 과정 수행
  //    (1) 이전 Effect 정리 (clean-up : 언마운트)
  //    (2) 그 다음 새로운 Effect 실행 (마운트)

  const handleClick = () => {

    setCount(count + 1);
  };

  // 렌더링
  return(
    <div>
      <h1>Count : {count}</h1>
      <button onClick={handleClick}>증가 버튼</button>
      <h2>
        부모로부터 전달받은 값 : {props.mihyun} {props.test}
      </h2>
    </div>
  )

}

export default Exam2;
