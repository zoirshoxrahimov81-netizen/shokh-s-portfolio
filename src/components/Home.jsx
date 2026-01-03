import shoh from "../assets/shoh.jpg"
import "../style/Home.css"

function Home() {
  return (
    <section className="home">
      <div className="content">
        <h1>My Portfolio</h1>

        <p>
          Hello, my name is Zoirshokh. I am 15 years old. I am from Uzbekistan,
          Namangan. My hobby is playing football and writing code.
          This is my portfolio — you will know more about me here.
        </p>

        <button>Let's go 🚀</button>
      </div>

      <div className="image-box">
        <img src={shoh} alt="Zoirshokh" />
      </div>
    </section>
  )
}

export default Home
