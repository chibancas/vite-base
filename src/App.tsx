// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'


// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

import { Routes, Route, Link } from 'react-router-dom'
import './App.css'
import { faHouse } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFill, faMailBulk, faPhone } from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
function App() {

  const galeria = [
    {
      img: "/portada1.jpg",
      texto: "Vista frontal del Ford Mustang 1971 — imponente y agresivo.",
      posicion: "left"
    },
    {
      img: "/portada2.jpg",
      texto: "Motor V8 Windsor Stroked 408 ci, corazón del Restomod.",
      posicion: "right"
    }
  ]

  return (
    <>
      <Routes>
        <Route path="/" element={""} />
        <Route path="/contact" element={""} />
      </Routes>

      <header
        className="relative
        md:flex flex-col w-full h-[80vh] bg-cover bg-center bg-no-repeat text-white bg-[url('/portada1.jpg')]">
        <nav className="w-full flex justify-between items-center bg-blue-50/15 text-2xl sm:text-4xl md:text-5xl backdrop-blur-md">
          <Link to="">
            <FontAwesomeIcon icon={faHouse} /> <span>Inicio</span>
          </Link>
          <Link to="">
            <FontAwesomeIcon icon={faFill} /> <span>Contacto</span>
          </Link>
        </nav>

        <article className="md:max-w-5/12 text-white bg-gray-400/20 backdrop-blur-3xl flex flex-row flex-wrap gap-3
        md:relative md:top-2 md:left-14
        p-3 rounded-3xl">
          <h1 className="text-2xl font-bold leading-tight text-center">
            Ford Mustang Sportsroof 1971
            <br />
            <strong>
              Unidad Única Restomod
            </strong>
          </h1>

          <ul className="text-sm leading-relaxed">
            <li>Restaurado y mejorado con estilo <strong>Restomod</strong>.</li>
            <li><strong>Motor V8 Windsor 6.7 L (408 ci)</strong> — potencia brutal y sonido inconfundible.</li>
            <li>Aceleración de <strong>0 a ¼ milla en solo 10.9 s</strong>.</li>
            <li><strong>Inyección electrónica Holley</strong> para máxima precisión y rendimiento.</li>
            <li><strong>Transmisión 4R70W</strong> de altas prestaciones.</li>
            <li><strong>Importado de EE. UU.</strong>, interior original con detalles de competición.</li>
          </ul>
        </article>
      </header>



      <section className='galeria'>

        {galeria.map((fila, indice) => (
          <figure className={indice % 2 === 0 ? "left" : "right"} key={indice}
          >
            <img src={fila.img} alt="Foto espectacular del Ford Mustang" />
            <figcaption>
              {fila.texto}
            </figcaption>
          </figure>
        ))}

        {/* <figure className='left'>
          <img src="/portada2.jpg" alt="" />
          <figcaption>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur sunt odio voluptatibus. Accusamus sunt dolore optio harum sit. Suscipit placeat, sunt aliquam aliquid vel architecto? Voluptate numquam consequuntur incidunt sunt?
          </figcaption>
        </figure>

        <figure className='right'>
          <img src="/portada1.jpg" alt="" />
          <figcaption>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsam doloremque voluptate libero laudantium magni quo eum. Necessitatibus enim unde ea, porro accusamus ipsum assumenda, quos maiores, quibusdam sapiente amet ipsam.
          </figcaption>
        </figure> */}


      </section>

      <footer>
        <h1>
          Contacta con nosotros
        </h1>

        <Link to={''}>
          <FontAwesomeIcon icon={faMailBulk} />
          <span>
            Email: chibancas1@gmail.com
          </span>
        </Link>

        <Link to={''}>
        <FontAwesomeIcon icon={faPhone} />
          <span>
            Nº: 695 97 40 04
          </span>
        </Link>

        <Link to={''}>
        <FontAwesomeIcon icon={faWhatsapp} />
          <span>
            Nº: 695 97 40 04
          </span>
        </Link>
      </footer>
    </>
  )
}
export default App