import React, {useEffect, useState} from 'react'


const Counting = ({ alvo, velocidade=1000 }) => {
    const [time, setTime]= useState(0);

    const limite = alvo;
    const velocidadeMs = velocidade;

    useEffect(() => {
            let intervaloId;

            intervaloId= setInterval(() => {
                setTime((prevTime) => {
                    if (limite ===0) {
                        clearInterval(intervaloId);
                        return 0;
                    }
                    const novoTempo = prevTime + 1;

                    if (prevTime >= limite){
                        clearInterval(intervaloId);
                        return limite;
                    }
                    return novoTempo;
                })
            }, velocidadeMs)
            return () => clearInterval(intervaloId);
    }, [limite, velocidadeMs])

  return (
    <div>
        <h1 className='text-7xl font-bold'>{time}+</h1>
    </div>
  )
}

export default Counting