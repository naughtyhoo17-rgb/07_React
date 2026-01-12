import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  // React 개발 모드에서만 동작하는 래퍼 컴퍼넌트
  // 1. 잠재적 문제 탐지
  // 2. 일부 함수 2회 실행 (개발자에 대한 경고 개념)
  // 3. 오래된 API 사용 탐지 => 실사용(프로덕션)에는 아무런 영향 없음

  //<StrictMode>
    <App />
  //</StrictMode>,
)
