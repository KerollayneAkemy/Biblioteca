import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import {
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Clock
} from 'lucide-react';

const trending = [
  {
    id: '01',
    title: 'Narrativas Quânticas',
    desc: 'Como a narrativa não-linear está reformulando o romance moderno.',
    author: 'DR. ARIS VOGEL',
    color: 'purple'
  },
  {
    id: '02',
    title: 'Estéticas Sintetizadas',
    desc: 'A beleza da poesia e prosa geradas algoritmicamente.',
    author: 'CLAIRE DE LUNE',
    color: 'blue'
  },
];

const finished = [
  {
    title: 'O Indivíduo Soberano',
    author: 'James Dale Davidson & Lord William Rees-Mogg',
    date: 'OUT 2023'
  },
  {
    title: 'A Revolta de Atlas',
    author: 'Ayn Rand',
    date: 'AGO 2023'
  },
  {
    title: 'Hábitos Atômicos',
    author: 'James Clear',
    date: 'MAI 2023'
  },
];

const forYou = [
  {
    time: '08:45',
    title: 'A Psicologia da Cor no Design de Interfaces',
    tags: 'Design • Insight'
  },
  {
    time: '15:20',
    title: 'Solidão Urbana: Um Ensaio Fotográfico',
    tags: 'Fotografia • Narrativa'
  },
  {
    time: '05:10',
    title: 'O Futuro do Conhecimento Descentralizado',
    tags: 'Tecnologia • Futuro'
  },
];

const Home = () => {
  const navigate = useNavigate();

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(true);
    }, 50);

    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`home-page ${visible ? 'visible' : ''}`}>

      {/* HEADER */}
      <header className="top-header">

        <div className="header-tabs">
          <span className="tab active">Explorar</span>
          <span className="tab">Coleções</span>
          <span className="tab">Arquivo</span>
        </div>

        <div className="header-right">

          <div className="search-box">

            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>

            <input
              type="text"
              placeholder="Buscar no santuário..."
            />

          </div>

          {/* avatar */}
          <div className="user-avatar-header"></div>

        </div>

      </header>

      {/* HERO */}
      <section className="hero-section">

        <div className="hero-texture" aria-hidden="true">
          <div className="hero-orb hero-orb-1"></div>
          <div className="hero-orb hero-orb-2"></div>
          <div className="hero-grid"></div>
        </div>

        <div className="hero-content">

          <span className="overline">
            MANUSCRITO EM DESTAQUE
          </span>

          <h1 className="hero-title">
            A Arquitetura
            <br />
            do Silêncio
          </h1>

          <p className="hero-desc">
            Uma exploração profunda nos espaços entre os pensamentos,
            onde o minimalismo digital encontra a filosofia humana clássica.
          </p>

          <div className="hero-buttons">

            <button
              className="btn-hero-primary"
              onClick={() => navigate('/leitor/1')}
            >
              Começar a Ler
              <ArrowRight size={16} />
            </button>

            <button className="btn-hero-ghost">
              Ver Antologia
            </button>

          </div>

        </div>

        <div className="hero-fade-bottom"></div>

      </section>

      {/* EM ALTA */}
      <section className="content-section">

        <div className="section-header">

          <div>
            <h2>Em Alta Agora</h2>
            <p>As peças mais curadas desta semana.</p>
          </div>

          <button className="view-all-link">
            VER TODOS
            <ArrowRight size={13} />
          </button>

        </div>

        <div className="popular-grid">

          <div
            className="popular-card large"
            onClick={() => navigate('/leitor/1')}
          >

            <div className="card-header-row">
              <span className="card-category">
                FILOSOFIA
              </span>

              <TrendingUp
                size={16}
                className="card-trend-icon"
              />
            </div>

            <div className="card-bottom">

              <h3>
                Ecos de um
                <br />
                Fantasma Digital
              </h3>

              <p className="card-meta">
                Julian Vane • 12 min de leitura
              </p>

              <div className="card-progress">
                <div
                  className="fill"
                  style={{ width: '60%' }}
                ></div>
              </div>

            </div>

          </div>

          <div className="popular-subgrid">

            <div
              className="popular-card medium"
              onClick={() => navigate('/leitor/2')}
            >
              <span className="card-category">
                TECNOLOGIA
              </span>

              <h3>A Alma de Silício</h3>

              <p className="card-meta">
                Elena Moretti
              </p>
            </div>

            <div className="popular-small-row">

              <div
                className="popular-card small"
                onClick={() => navigate('/leitor/3')}
              >
                <span className="card-category">
                  DESIGN
                </span>

                <h3>Rituais Minimalistas</h3>

                <p className="card-meta">
                  S. K. Tan
                </p>
              </div>

              <div
                className="popular-card small"
                onClick={() => navigate('/leitor/4')}
              >
                <span className="card-category">
                  ARTE
                </span>

                <h3>Vazio Cromático</h3>

                <p className="card-meta">
                  Marcus Thorne
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* TENDÊNCIAS */}
      <section className="content-section">

        <div className="section-header">
          <div>
            <h2>Tendências</h2>
            <p>Discussões dinâmicas emergindo da rede.</p>
          </div>
        </div>

        <div className="trending-grid">

          {trending.map((item) => (
            <div
              key={item.id}
              className="trending-card"
            >

              <div className="trend-rank">
                {item.id}
              </div>

              <TrendingUp
                size={15}
                className="trend-corner-icon"
              />

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

              <div className="trend-author">

                <div className={`trend-dot ${item.color}`}></div>

                <span>{item.author}</span>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* LIDOS */}
      <section className="content-section">

        <div className="section-header">
          <div>
            <h2>Lidos Recentemente</h2>
            <p>
              Sua jornada pelo arquivo do santuário digital.
            </p>
          </div>
        </div>

        <div className="finished-grid">

          {finished.map((book, i) => (
            <div
              key={i}
              className="finished-card"
            >

              <div className="finished-badge">
                <CheckCircle2 size={10} />
                CONCLUÍDO
              </div>

              <h3>{book.title}</h3>

              <p className="finished-author">
                {book.author}
              </p>

              <p className="finished-date">
                LIDO EM {book.date}
              </p>

            </div>
          ))}

        </div>

      </section>

      {/* PARA VOCÊ */}
      <section className="content-section for-you-section">

        <h2>Para Você</h2>

        <div className="for-you-list">

          {forYou.map((item, i) => (
            <div
              key={i}
              className="for-you-item"
            >

              <div className="for-you-time">

                <Clock size={12} />

                <span>
                  {item.time} LEITURA
                </span>

              </div>

              <div className="for-you-body">

                <h4>{item.title}</h4>

                <p>{item.tags}</p>

              </div>

              <ArrowRight
                size={16}
                className="for-you-arrow"
              />

            </div>
          ))}

        </div>

      </section>

      {/* FOOTER */}
      <footer className="home-footer">

        <p>
          © 2024 Atelier Digital. Todos os direitos reservados.
        </p>

        <div className="footer-links">
          <a href="#">Termos de Uso</a>
          <a href="#">Privacidade</a>
          <a href="#">Suporte</a>
        </div>

      </footer>

    </div>
  );
};

export default Home;