import React from 'react'

const Cards = () => {

  const cardData = [
    {
      img1: "../../public/cards/card1-img.jpg",
      img2: "../../public/cards/card1.2-img.jpg",
      title: "Buquês de Casamento",
      text: "Buquês que transformam flores em memórias e eternizam o seu grande dia.",
      button: "Ver Mais",
    },
    {
      img1: "../../public/cards/card2-img.jpg",
      img2: "../../public/cards/card2.2-img.jpg",
      title: "Flores Ornamentares",
      text: "Buquês que transformam flores em memórias e eternizam o seu grande dia",
      button: "Ver Mais",
    },
    {
      img1: "../../public/cards/card3-img.jpg",
      img2: "../../public/cards/card3.2-img.jpg",
      title: "Buquês Populares",
      text: "Buquês que transformam flores em memórias e eternizam o seu grande dia.",
      button: "Ver Mais",
    },
    {
      img1: "../../public/cards/card4-img.jpg",
      img2: "../../public/cards/card4.2-img.jpg",
      title: "Flores Luxuosas",
      text: "Buquês que transformam flores em memórias e eternizam o seu grande dia.",
      button: "Ver Mais",
    },
    {
      img1: "../../public/cards/card5-img.jpg",
      img2: "../../public/cards/card5.2-img.jpg",
      title: "Buquês de Casamento",
      text: "Buquês que transformam flores em memórias e eternizam o seu grande dia.",
      button: "Ver Mais",
    },
    {
      img1: "../../public/cards/card6-img.jpg",
      img2: "../../public/cards/card6.2-img.jpg",
      title: "Buquês de Casamento",
      text: "Buquês que transformam flores em memórias e eternizam o seu grande dia.",
      button: "Ver Mais",
    },
    {
      img1: "../../public/cards/card7-img.jpg",
      img2: "../../public/cards/card7.2-img.jpg",
      title: "Buquês de Casamento",
      text: "Buquês que transformam flores em memórias e eternizam o seu grande dia.",
      button: "Ver Mais",
    },
    {
      img1: "../../public/cards/card8-img.jpg",
      img2: "../../public/cards/card8.2-img.jpg",
      title: "Buquês de Casamento",
      text: "Buquês que transformam flores em memórias e eternizam o seu grande dia.",
      button: "Ver Mais",
    },
  ];

  return (
    <div>
      <section>
        <div className='p-6'>
          <hr className='mx-20 my-20 text-gray-300'/>
          <p className='text-2xl text-rose-300 font-bold text-center mb-3 mt-15'>Papel & Caneta</p>
          <h1 className="text-4xl font-bold text-center mb-10">
            Nossa Jornada Pelas Flores
          </h1>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-8xl mx-20'>
            {cardData.map((card, index) => (
              <div
                key={index}
              >

                <div className='bg-white shadow-xl relative h-135 w-full max-w-100 p-3 rounded-4xl group overflow-hidden'>
                  <div className=''>
                    <img src={card.img1} alt="img1" className=' absolute inset-0 w-100 h-95 p-4 rounded-4xl object-cover transition-transform duration-800 ease-in-out group-hover:-translate-x-full z-20' />
                    <img src={card.img2} alt="img2" className=' absolute inset-0 w-100 h-95 p-4 rounded-4xl object-cover translate-x-full transition-transform duration-800 ease-in-out group-hover:translate-x-0 z-10' />

                  </div>
                  <div className='absolute bottom-4 left-1/2 transform -translate-x-1/2 text center px-4  '>
                    <p className='text-2xl text-center '>{card.title}</p>
                    <p className='text-center p-3 '>{card.text}</p>
                    <button className='bnt
                     bg-pink-500 h-10 w-25 mx-33 text-center p-2 rounded-2xl hover:bg-pink-600 transition'>{card.button}</button>
                  </div>

                </div>

              </div>
            ))}


          </div>
        </div>
        <div>
        </div>
      </section>

    </div>

  )
}

export default Cards;