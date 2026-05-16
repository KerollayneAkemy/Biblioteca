import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import {
  ArrowLeft,
  Type,
  BookOpen,
  Settings,
  Bookmark,
 Share2,
  ChevronUp,
  ChevronDown,
  Moon,
  Focus
} from 'lucide-react';

import './Reader.css';

const Reader = () => {

  const navigate = useNavigate();
  const { id } = useParams();

  const [fontSize, setFontSize] = useState('md');
  const [scrollPct, setScrollPct] = useState(0);

  // ACESSIBILIDADE
  const [blueLight, setBlueLight] = useState(false);
  const [focusMode, setFocusMode] = useState(false);

  // SCROLL
  useEffect(() => {

    window.scrollTo(0, 0);

    const onScroll = () => {

      const el = document.documentElement;

      const pct = Math.round(
        (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100
      );

      setScrollPct(pct || 0);
    };

    window.addEventListener('scroll', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
    };

  }, []);

  // DETECTA SAÍDA DO FULLSCREEN
  useEffect(() => {

    const handleFullscreenChange = () => {

      if (!document.fullscreenElement) {
        setFocusMode(false);
      }
    };

    document.addEventListener(
      'fullscreenchange',
      handleFullscreenChange
    );

    return () => {

      document.removeEventListener(
        'fullscreenchange',
        handleFullscreenChange
      );
    };

  }, []);

  // FONTES
  const fontSizeMap = {
    sm: '1rem',
    md: '1.15rem',
    lg: '1.35rem'
  };

  // LUZ AZUL
  const toggleBlueLight = () => {
    setBlueLight(!blueLight);
  };

  // MODO FOCO
  const toggleFocusMode = async () => {

    // ENTRAR
    if (!document.fullscreenElement) {

      setFocusMode(true);

      try {

        await document.documentElement.requestFullscreen();

      } catch (error) {

        console.log(error);
      }

    } else {

      // SAIR
      try {

        await document.exitFullscreen();

        setFocusMode(false);

      } catch (error) {

        console.log(error);
      }
    }
  };

  return (

    <div className={`
      reader-page
      ${blueLight ? 'blue-light' : ''}
      ${focusMode ? 'focus-mode' : ''}
    `}>

      {/* PROGRESSO */}
      <div className="reader-progress-ribbon">
        <div
          className="fill"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* TOPBAR */}
      <header className="reader-topbar">

        {/* VOLTAR */}
        <button
          className="reader-back"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={15} />
          <span>Atelier Digital</span>
        </button>

        {/* CONTROLES */}
        <div className="reader-controls">

          {/* FONT SIZE */}
          <div className="font-size-controls">

            <button
              className={fontSize === 'sm' ? 'active' : ''}
              onClick={() => setFontSize('sm')}
              title="Fonte pequena"
            >
              <Type size={13} />
            </button>

            <button
              className={fontSize === 'md' ? 'active' : ''}
              onClick={() => setFontSize('md')}
              title="Fonte média"
            >
              <Type size={16} />
            </button>

            <button
              className={fontSize === 'lg' ? 'active' : ''}
              onClick={() => setFontSize('lg')}
              title="Fonte grande"
            >
              <Type size={20} />
            </button>

          </div>

          {/* LUZ AZUL */}
          <button
            className={`ctrl-btn ${blueLight ? 'active' : ''}`}
            onClick={toggleBlueLight}
            title="Luz Azul"
          >
            <Moon size={16} />
          </button>

          {/* MODO FOCO */}
          <button
            className={`ctrl-btn ${focusMode ? 'active' : ''}`}
            onClick={toggleFocusMode}
            title={focusMode ? 'Sair do foco' : 'Modo foco'}
          >

            {focusMode ? '✖' : <Focus size={16} />}

          </button>

          {/* OUTROS */}
          <button className="ctrl-btn" title="Índice">
            <BookOpen size={16} />
          </button>

          <button className="ctrl-btn" title="Configurações">
            <Settings size={16} />
          </button>

          <button className="ctrl-btn" title="Salvar página">
            <Bookmark size={16} />
          </button>

          <button className="ctrl-btn" title="Compartilhar">
            <Share2 size={16} />
          </button>

        </div>

      </header>

      {/* MAIN */}
      <main
        className="reader-main"
        style={{
          fontSize: fontSizeMap[fontSize]
        }}
      >

        {/* CAPÍTULO */}
        <div className="reader-chapter">

          <span className="chapter-eyebrow">
            CAPÍTULO IV
          </span>

          <h1 className="reader-book-title">
            A Arquitetura do Silêncio
          </h1>

          <div className="reader-meta">

            <span>12 min restantes</span>

            <span className="dot">·</span>

            <span>4.209 palavras</span>

          </div>

        </div>

        {/* TEXTO */}
        <div className="reader-body">

          <p>
            Na era digital, o silêncio não é mais a ausência de som,
            mas a ausência de interrupção.
          </p>

          <blockquote>
            "Os maiores pensadores de nossa época não buscam mais
            informação, buscam espaço."
          </blockquote>

          <p>
            Priorizamos uma experiência premium e cinematográfica
            focada totalmente na leitura.
          </p>

          <p>
            Conforme o usuário mergulha no texto,
            o restante da interface desaparece.
          </p>

          <p>
            O Atelier Digital foi criado para proporcionar
            concentração profunda, conforto visual e imersão.
          </p>

        </div>

        {/* NAVEGAÇÃO */}
        <div className="chapter-nav">

          <div className="chapter-nav-item prev">

            <span className="nav-dir">
              ← ANTERIOR
            </span>

            <span className="nav-ch-title">
              A Geometria do Pensamento
            </span>

          </div>

          <div className="chapter-nav-item next">

            <span className="nav-dir">
              PRÓXIMO →
            </span>

            <span className="nav-ch-title">
              Paisagens Cognitivas
            </span>

          </div>

        </div>

      </main>

      {/* BOTÕES FLUTUANTES */}
      <div className="reader-floats">

        <button
          className="float-arrow"
          onClick={() =>
            window.scrollBy({
              top: -400,
              behavior: 'smooth'
            })
          }
        >
          <ChevronUp size={18} />
        </button>

        <button
          className="float-arrow"
          onClick={() =>
            window.scrollBy({
              top: 400,
              behavior: 'smooth'
            })
          }
        >
          <ChevronDown size={18} />
        </button>

      </div>

    </div>
  );
};

export default Reader;