import { useState, useEffect } from "react";
import "./page.css";


function Qualifications() {
    const [formacoesAtiva, setFormacoesAtiva] = useState(true);

    useEffect(() => {
        let lastScrollY = window.scrollY;
        
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const isScrollingDown = currentScrollY > lastScrollY;
            
            const items = document.querySelectorAll('.timeline-item');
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
    }, [formacoesAtiva]); // Adiciona formacoesAtiva como dependência para reexecutar quando mudar de aba

    return(
        <div className="qualifications" id="qualifications">
            <h1 className="title">QUALIFICAÇÕES</h1>
            <div className="qualifications-content">
                <div className="Buttons">
                    <a href="#" 
                       className={formacoesAtiva ? 'active' : ''} 
                       onClick={(e) => { e.preventDefault(); setFormacoesAtiva(true); }}>
                        FORMAÇÕES
                    </a>
                    <a href="#" 
                       className={!formacoesAtiva ? 'active' : ''} 
                       onClick={(e) => { e.preventDefault(); setFormacoesAtiva(false); }}>
                        TRABALHOS
                    </a>
                </div>
                <div className="timeline-container">
                    <div className="vertical-line"></div>

                    {formacoesAtiva ? (
                        <>
                            <div className="timeline-item right">
                                <div className="timeline-content">
                                    <h3>Engenharia da computação</h3>
                                    <p>SP - Uniso</p>
                                    <span>cursando quinto semestre</span>
                                </div>
                            </div>

                            <div className="timeline-item left">
                                <div className="timeline-content">
                                    <h3>CS 50</h3>
                                    <p>HAVARD</p>
                                    <span>dez. 2023 - mar. 2024</span>
                                </div>
                            </div>

                            <div className="timeline-item right">
                                <div className="timeline-content">
                                    <h3>Python fullstack</h3>
                                    <p>UDEMY</p>
                                    <span>Jul. 2023 - nov. 2023</span>
                                </div>
                            </div>

                            <div className="timeline-item left">
                                <div className="timeline-content">
                                    <h3>Certificação front-end</h3>
                                    <p>META</p>
                                    <span>cursando</span>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Aqui você pode adicionar o conteúdo para a aba Trabalhos */}
                            <div className="timeline-item right">
                                <div className="timeline-content">
                                    <h3>Assistente de TI</h3>
                                    <p>Grupo Mns</p>
                                    <span>Dez. 2024 - Mar. 2025</span>
                                </div>
                            </div>
                            <div className="timeline-item left">
                                <div className="timeline-content">
                                    <h3>Desenvolvedor Web</h3>
                                    <p>Freelancer</p>
                                    <span>Atual</span>
                                </div>
                            </div>
                            <div className="timeline-item right">
                                <div className="timeline-content">
                                    <h3>Desenvolvedor Front-end</h3>
                                    <p>Digital Aligner</p>
                                    <span>Mar. 2025 - Atual</span>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Qualifications;
