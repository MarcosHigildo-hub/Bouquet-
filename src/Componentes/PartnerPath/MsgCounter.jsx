import React from 'react'
import Counting from './Counting'



const Countingtxt = ({ texto }) => {
  return (
    <div>{texto}</div>
  )
}


const MsgCounter = () => {
  return (
    <div className='w-full
     max-w-3xl mx-auto px-4  sm:px-2'>
      <div className=''>
        <h1 className='text-3xl md:text-4xl font-bold  sm:text-2xl'>A excelência é o nosso compromisso. Cada arranjo é criado com atenção meticulosa aos detalhes</h1>
        <br />
        <h3 className='text-xl md:text-2xl sm:text-lg'>A dedicação em nosso trabalho é a certeza de que você receberá um produto de alta qualidade, feito para durar e encantar.</h3>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10 text-center'>
        {/* CONTAGEM E SEU TEXTO */}
        <div className='mb-6'>
          <Counting alvo={780} velocidade={1} />
          <Countingtxt texto="Clientes Satisfeitos" />
        </div>
        <div className='mb-6'>
          <Counting alvo={379} velocidade={1} />
          <Countingtxt texto="Projetos Concluídos" />
        </div>
        <div className='mb-6'>
          <Counting alvo={25} velocidade={1} />
          <Countingtxt texto="Anos de Experiência" />
        </div>
      </div>
    </div>
  )
}

export default MsgCounter
