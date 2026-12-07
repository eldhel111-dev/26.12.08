import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  // 이름
  // 취미
  // 기술스택

  return (
    <main className="p-8">
      <div>
        <h1 className="text-3xl font-bold text-stone-900">이정환</h1>
        <p className="mt-3 text-stone-500">게임</p>
        <span className="mt-3bg-amber-500 rounded-b-full px-3 py-1 border-2">NEW</span>
        <p>AX 엔지니어</p>
      </div>
    </main>
  )
}
export default App;
