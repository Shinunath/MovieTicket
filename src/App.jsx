// import React from 'react'
// import { useEffect, useState } from 'react'
// import Form from './components/Form';

// export default function App() {
//   let [movies, setMovies] = useState([])
//   let getdata = async () => {
//     let data = await fetch("http://localhost:3000/api/movie/getmovies");
//     let res = await data.json();
//     if (res.success) {
//       setMovies([...res.data])
//     }
//   }
//   useEffect(() => {
//     getdata()
//   }, [])
//   return (
//     <>
//     <Form/> 
//       <div className='bg-amber-100 p-5  h-screen'>
//         {/* <input type="file" e.target.files[0] /> */}
//         {movies?.map((v, i) => (
//           <>
//             <div className='min-w-fit h-fit flex gap-2 p-3 m-auto border ' key={i}>
//               <img className='w-50 h-50' src={v.poster.url} />
//               {v.video.filename.includes(".mp4") ?
//                 <video src={v.video.url} controls></video>
//                 : <img className='w-50 h-50' src={v.video.url} />}
//             </div>
//           </>
//         ))}
//       </div>
      
//     </>
//   )
// }



import React from 'react'
import Navbar from './components/Navbar'
import './App.css';
import { Routes, Route, BrowserRouter } from 'react-router-dom'

import Footer from './components/Footer.jsx'
import Home from './components/Home.jsx'

import Order from './components/Order.jsx'
import ModalMovie from './components/ModalMovie.jsx';
// import LoginModal from './components/LoginModal.jsx'


function App() {
  return (
    <>
      <div className="pt-[80px]">
        <Navbar />
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/order" element={<Order />} />
        <Route path="/movie/:name" element={<ModalMovie />} />

      </Routes>

      <Footer />
    </>

  )
}

export default App
