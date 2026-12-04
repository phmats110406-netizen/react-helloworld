
import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img
            src={heroImg}
            className="base"
            width="170"
            height="179"
            alt=""
          />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>

        <div>
          <h1>CHÀO MỪNG BẠN ĐẾN VỚI ITC</h1>

          <p>
            Khám phá thế giới công nghệ – Nơi ý tưởng trở thành hiện thực!
          </p>

          <p>
            💻 ITC – Kết nối đam mê, sáng tạo tương lai.
          </p>

          <p>
            🚀 Học hỏi công nghệ mới, phát triển tư duy và chinh phục
            những giới hạn của bản thân.
          </p>

          <p>
            🌐 Cùng nhau xây dựng, đổi mới và tạo nên những giá trị
            công nghệ cho cộng đồng.
          </p>
        </div>

        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Bạn đã nhấn {count} lần
        </button>
      </section>
    </>
  )
}

export default App
