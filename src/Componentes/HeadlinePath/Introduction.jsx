import React from "react";

const Introduction = () => {
    return (
        <div className="flex  flex-col gap-6 justify-center items-center">
            <div className="font-bold text-[36px] font-serif">
                <h1>Buquês que Criam Lembranças.</h1>
            </div>
            <div className="ml-10">
                <p className="text-gray-800 border-l-4 border-pink-500 pl-6 rounded-sm">
                    Mais do que flores, nossos buquês são histórias vivas.
                    Criados com cuidado e atenção, cada arranjo celebra a vida,
                    a conexão e os momentos especiais que queremos guardar para sempre.
                </p>
            </div>
            <div>
                <button className="bg-pink-500 hover:bg-pink-600 active:bg-pink-700 
                 text-white font-semibold py-2 px-6 rounded-full ">
                    Descubra os Nossos buquês
                </button>
            </div>


        </div>

    );
};

export default Introduction;