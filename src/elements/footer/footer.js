import './footer.css';
import img1 from '../images/github-brands-solid-full (1).svg';
import img2 from '../images/linkedin-brands-solid-full (1).svg';
import img3 from '../images/spotify-brands-solid-full (1).svg';


function Footer() {
    return (
        <footer>
            <p className="footer-text">&copy; {new Date().getFullYear()} Pedro. Todos os direitos reservados.</p>
            <nav className="footer-nav">
                <button onClick={() => window.open('https://github.com/LedroPucas', '_blank')}><img src={img1} alt="github" /></button>
                <button onClick={() => window.open('https://www.linkedin.com/in/pedro-lucas-1b4534285/', '_blank')}><img src={img2} alt="linkedin" /></button>
                <button onClick={() => window.open('https://open.spotify.com/user/skf0tyrw85cgoo6x8r5rqr949', '_blank')}><img src={img3} alt="spotify" /></button>
            </nav>
        </footer>
    );
}

export default Footer;
