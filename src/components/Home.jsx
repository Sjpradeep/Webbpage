import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {


    const navigate=useNavigate();

    function PUBG(){
        navigate('/About')
    }
  return (
    <>
      <section> Home
        <button onClick={PUBG}>Go to about</button>
      </section>
    </>
  )
}

export default Home
