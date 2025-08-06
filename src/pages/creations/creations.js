import './creations.css';
import img from '../../elements/images/Group 2.png';
import img2 from '../../elements/images/Group 3.png';
import img3 from '../../elements/images/Group 4.png';

import { useEffect } from 'react';

import YouTube from 'react-youtube';

function Example() {
  const onPlayerReady = (event) => {    
    // access to player in all event handlers via event.target
    event.target.pauseVideo();
  }

  const opts = {
    height: '800',
    width: '800',
    playerVars: {
      // https://developers.google.com/youtube/player_parameters
      autoplay: 1,
    },
  };

  return <YouTube videoId="me-Holj73Fo" opts={opts} onReady={onPlayerReady} />;
}

function Creations() {
    useEffect(() => {
        let lastScrollY = window.scrollY;
        
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const isScrollingDown = currentScrollY > lastScrollY;
            
            const items = document.querySelectorAll('.item');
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

    return(
        <div className="creations" id="creations">
            <h1 className='tittle'>ALGUMAS DAS MINHAS CRIAÇÕES</h1>
            <div>
                <div className='item gpt'>
                    <img src={img2} alt="" />
                    <div className='text gpt'>
                        <h1>Fúria chat</h1>
                        <p>Realizei uma pagina web totalmete responsiva ultilizando React e a API do ChatGPT para interagir com o usuario, e responder perguntas apenas relacionadas ao Time de e-sports Fúria</p>
                        <button onClick={() => window.open('https://teste-furia1.vercel.app/', '_blank')}>Ver Projeto</button>
                    </div>
                </div>
                <div className='item lucky'>
                    <div className='text lucky'>
                        <h1>Lucky</h1>
                        <p>Ultilizando Html, Js, CSS e bootstrap, realizei este site, que viza uma pequena empresa de jardinagem, na qual vende arranjos de flores e plantas e pequenos jardins</p>
                        <button onClick={() => window.open('https://ledropucas.github.io/Luky-Shrub/', '_blank')}>Ver Projeto</button>
                    </div>
                    <img src={img} alt="" />
                </div>
                <div className='item uniso'>
                    <img src={img3} alt="" />
                    <div className='text uniso'>
                        <h1>Uniso Mapp</h1>
                        <p>Ultilizando Html, Js, CSS e bootstrap, realizei este site, que viza uma pequena empresa de jardinagem, na qual vende arranjos de flores e plantas e pequenos jardins</p>
                        <button onClick={() => window.open('https://unisomapp.nucleotiuniso.com.br/', '_blank')}>Ver Projeto</button>
                    </div>
                </div>
                <div className='item youtube'>
                    <div className='text youtube'>
                        <h1>People Sync</h1>
                        <p>Ultilizando Html, Js, CSS, N8N, Dbeaver, e outras tecnologias, Eu e meu grupo, desenvolvemos um site direcionado a Gestão de Funcionarios, onde podemos atribuir tarefas, projetos e emopresas diferentes, para melhor controle de horários e projetos</p>
                        <button onClick={() => window.open('https://www.youtube.com/watch?v=me-Holj73Fo', '_blank')}>Ver Projeto</button>
                    </div>
                    <Example />
                </div>
            </div>
        </div>
    )
}

export default Creations;