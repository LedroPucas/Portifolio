import './contact.css';
import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

function Contact({ onClose }) {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ message: '', isError: false });

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ message: '', isError: false });

    emailjs
      .sendForm(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        form.current,
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY,
      )
      .then(
        (result) => {
          console.log(result.text);
          setStatus({ 
            message: 'Mensagem enviada com sucesso! Entrarei em contato em breve.', 
            isError: false 
          });
          form.current.reset();
        },
        (error) => {
          console.error('Error:', error);
          setStatus({ 
            message: 'Erro ao enviar mensagem. Por favor, tente novamente mais tarde.', 
            isError: true 
          });
        }
      )
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <div className='contact' id='contact'>
      <div className="contact-content">
        {onClose && (
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        )}
        <h1>ENTRE EM CONTATO</h1>
        <form ref={form} onSubmit={sendEmail}>
          <div className="form-group">
            <label htmlFor="name">Nome</label>
            <input 
              type="text" 
              id="name" 
              name="user_name" 
              placeholder="Seu nome" 
              required 
              disabled={isSubmitting}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              name="user_email" 
              placeholder="seu@email.com" 
              required 
              disabled={isSubmitting}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Mensagem</label>
            <textarea 
              id="message" 
              name="message" 
              placeholder="Como posso te ajudar?" 
              required 
              disabled={isSubmitting}
            />
          </div>
          
          {status.message && (
            <div className={`status-message ${status.isError ? 'error' : 'success'}`}>
              {status.message}
            </div>
          )}
          
          <button 
            type="submit" 
            disabled={isSubmitting}
            className={isSubmitting ? 'loading' : ''}
          >
            {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
