import React from 'react'
import maishiy from "../assets/maishiy.jpg"
import "../style/MyProjects.css"

function MyProjects() {
  return (
    <div className="project">
      {/* LEFT IMAGE */}
      <div className="project-image">
        <img src={maishiy} alt="Maishiy Market" />
      </div>

      {/* RIGHT CONTENT */}
      <div className="project-content">
        <h2>Maishiy Market</h2>
        <p>
          Maishiy Market — bu zamonaviy onlayn do‘kon bo‘lib, foydalanuvchilarga
          maishiy texnika va elektronika mahsulotlarini qulay tarzda ko‘rish
          hamda savatchaga qo‘shish imkonini beradi.
        </p>

        <ul>
          <li>🛒 Savatcha tizimi</li>
          <li>❤️ Like funksiyasi</li>
          <li>📦 Yangi mahsulotlar</li>
          <li>📱 Responsive dizayn</li>
        </ul>

        <a
          href="http://maishiy-marcket.netlify.app"
          target="_blank"
          rel="noreferrer"
          className="project-btn"
        >
          Loyihaga o‘tish →
        </a>
      </div>
    </div>
  )
}

export default MyProjects
