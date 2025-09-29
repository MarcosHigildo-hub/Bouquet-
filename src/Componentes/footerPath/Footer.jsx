import React from 'react'

const Footer = () => {
    return (
        <footer>
            <div className="max-w-[100%] m-0 p-6 grid grid-cols-4 gap-7 bg-pink-400 mt-320 ">
                <div>
                    <h3 class="text-xl font-semibold mb-4">Contacte-nos</h3>
                    <div className='flex items-center'>
                        <div><img src="/Icones/phone.svg" alt=""/></div>
                        <div className='flex flex-col m-3'>
                            <p>Apoio ao Cliente:</p>
                            <a href="tel:+(258) 87 123 4567" class="text-white hover:text-blue-500 cursor-pointer">+(258) 87 123 4567</a>
                        </div>
                    </div>

                    <div className='flex items-center'>
                        <div><img src="/Icones/mail.svg" alt=""/></div>
                        <div className='flex flex-col m-3'>
                            <p>Email de Suporte:</p>
                            <a href="PapeleCaneta@gmail.com" className="text-white hover:text-blue-500 cursor-pointer">PapeleCaneta@gmail.com</a>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-semibold mb-4">Empresa</h3>
                    <ul className="space-y-2 text-white">
                        <li><a href="#" className="hover:text-white">Sobre Nós</a></li>
                        <li><a href="#" className="hover:text-white">Liderança</a></li>
                        <li><a href="#" className="hover:text-white">Carreiras</a></li>
                        <li><a href="#" className="hover:text-white">Artigos & Notícias</a></li>
                        <li><a href="#" className="hover:text-white">Aviso Legal</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xl font-semibold mb-4">Serviços</h3>
                    <ul className="space-y-2 text-white">
                        <li><a href="#" >Entrega de Flores Frescas</a></li>
                        <li><a href="#">Buquês Personalizados</a></li>
                        <li><a href="#">Decorações de Casamento</a></li>
                        <li><a href="#">Decorações para Eventos Especiais</a></li>
                        <li><a href="#">Assinatura Mensal de Flores</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xl font-semibold mb-4">Nossa Galeria</h3>
                    <div className="grid grid-cols-2 gap-2">
                        <img src="/img/Gallery1.jpg" alt="Gallery 1" class="w-24 h-24 object-cover rounded" />
                        <img src="/img/Gallery2.jpg" alt="Gallery 2" class="w-24 h-24 object-cover rounded" />
                        <img src="/img/Gallery3.jpg" alt="Gallery 3" class="w-24 h-24 object-cover rounded" />
                        <img src="/img/Gallery4.jpg" alt="Gallery 4" class="w-24 h-24 object-cover rounded" />
                    </div>
                </div>
            </div>

            <div className="mt-12 border-t border-pink-500 pt-0 text-sm text-black text-center md:text-left md:flex md:justify-between max-w-7xl mx-auto px-6">
                <p>© 2025 Papel e Caneta. Todos os direitos reservados. Desenvolvido pela Cust Coding Solutions.</p>
                <div class="space-x-4 mt-2 md:mt-0">
                    <a href="#">Termos de Serviço</a>
                    <a href="#">Política de Privacidade</a>
                    <a href="#">Política de Cookies</a>
                </div>
            </div>
        </footer>

    )
}

export default Footer;