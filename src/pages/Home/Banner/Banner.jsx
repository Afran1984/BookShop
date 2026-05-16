import React from 'react'

const Banner = () => {

    
  return (
    <div className="hero bg-base-200 h-full w-10/12 mx-auto">
        <div className="hero-content flex-col lg:flex-row-reverse">
            <img 
            src="https://i.ibb.co.com/rfQww4tn/images-1.jpg"
            className="rounded-lg w-full h-full shadow-2xl"
            />
            <div>
            <h1 className="text-5xl font-bold">Books to freshen Up <br /> your book self</h1>
            <p className="py-6">
                Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                quasi. In deleniti eaque aut repudiandae et a id nisi.
            </p>
            <button className="btn bg-[#23BE0A]">View the List</button>
            </div>
        </div>
    </div>
  )
}

export default Banner