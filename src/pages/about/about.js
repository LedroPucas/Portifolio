import { useState, useEffect } from 'react';
import './about.css';
import img from '../../elements/images/myself.png';

const listname = ["DESENVOLVEDOR WEB", "DESENVOLVEDOR MOBILE", "DESENVOLVEDOR FRONT-END"];

function About() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [typedText, setTypedText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    // Efeito para animação de scroll
    useEffect(() => {
        let lastScrollY = window.scrollY;
        
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const isScrollingDown = currentScrollY > lastScrollY;
            
            const items = document.querySelectorAll('.about-img, .about-content h1, .about-content p');
            items.forEach(item => {
                const itemTop = item.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                
                // Adiciona a classe apenas quando descendo e o item entra na área visível
                if (isScrollingDown && itemTop < windowHeight - 100) {
                    item.classList.add('visible');
                }
                // Não remove a classe - elementos permanecem visíveis uma vez que aparecem
            });
            
            lastScrollY = currentScrollY;
        };

        // Adiciona o evento de scroll
        window.addEventListener('scroll', handleScroll);
        
        // Executa uma vez no carregamento
        handleScroll();

        // Remove o evento quando o componente é desmontado
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Efeito para animação de digitação
    useEffect(() => {
        const currentWord = listname[currentIndex];
        const typingSpeed = 150; // Velocidade de digitação
        const deletingSpeed = 100; // Velocidade ao apagar
        const delayAfterTyping = 2000; // Pausa antes de apagar

        const handleTyping = () => {
            if (isDeleting) {
                // Apagando
                if (typedText.length > 0) {
                    setTypedText(currentWord.substring(0, typedText.length - 1));
                } else {
                    setIsDeleting(false);
                    setCurrentIndex((prevIndex) => (prevIndex + 1) % listname.length);
                }
            } else {
                // Digitanto
                if (typedText.length < currentWord.length) {
                    setTypedText(currentWord.substring(0, typedText.length + 1));
                } else {
                    // Pausa e depois começa a apagar
                    setTimeout(() => setIsDeleting(true), delayAfterTyping);
                }
            }
        };

        const timer = setTimeout(handleTyping, isDeleting ? deletingSpeed : typingSpeed);

        return () => clearTimeout(timer);
    }, [typedText, isDeleting, currentIndex]);

    return(
        <div className="about" id="about">
            <div className='about-content'>
                <img src={img} alt="" className="about-img"/>
                <h1>MEU NOME É PEDRO LUCAS</h1>
                <h1>E SOU {typedText}<span className="cursor"></span></h1>
                <p>
                Olá! Me chamo Pedro Lucas Gomes de Mello, estudante do 5º semestre de Engenharia da Computação na Uniso. Sou apaixonado por desenvolvimento web, com foco especial em Front-end. Tenho me aprofundado em tecnologias como React, Next.js e diversas bibliotecas e APIs, sempre com o objetivo de criar interfaces modernas, responsivas e com ótima experiência para o usuário.
                <br></br>
                Já atuei como freelancer e também em estágios, onde tive a oportunidade de aplicar na prática meus conhecimentos em projetos reais, unindo design, performance e funcionalidade. Acredito que um bom desenvolvimento vai além do código — é sobre entender pessoas e transformar ideias em soluções eficientes e visualmente atraentes.
                <br></br>
                Fora do universo da programação, gosto de tocar guitarra, ouvir música e explorar ideias criativas que muitas vezes acabam inspirando meus projetos.
                </p>
            </div>
        </div>
    )
}

export default About;   