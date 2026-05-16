import React, { useState } from 'react';
import { Settings, LogOut, Edit2, Search, BookOpen, Star, CheckCircle2, BookMarked, Plus, ArrowRight } from 'lucide-react';
import './Profile.css';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';

const currentlyReading = [
  { id: 1, category: 'FILOSOFIA', title: 'Meditações', author: 'Marco Aurélio', pct: 84, pagesLeft: 12, coverClass: 'cover-dark' },
  { id: 2, category: 'TECNOLOGIA', title: 'Minimalismo Digital', author: 'Cal Newport', pct: 22, pagesLeft: 150, coverClass: 'cover-purple' },
];

const favorites = [
  { title: 'O Indivíduo Soberano', author: 'James Dale Davidson' },
  { title: 'Neuromancer', author: 'William Gibson' },
  { title: 'Stoner', author: 'John Williams' },
];

const finishedBooks = [
  { title: 'A Revolta de Atlas', author: 'Ayn Rand', date: 'JAN 2024' },
  { title: 'Hábitos Atômicos', author: 'James Clear', date: 'DEZ 2023' },
  { title: 'O Alquimista', author: 'Paulo Coelho', date: 'NOV 2023' },
];

const toRead = [
  { title: 'Duna: O Messias', author: 'Frank Herbert' },
  { title: 'O Jogo das Contas de Vidro', author: 'Hermann Hesse' },
  { title: 'O Hobbit', author: 'J. R. R. Tolkien' },
];

const Profile = () => {
  const navigate  = useNavigate();
  const { user, signOut } = useAuth();

  const displayName  = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Leitor';
  const displayEmail = user?.email || '';
  const avatarLetter = displayName[0]?.toUpperCase() || 'L';

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <div className="profile-page">
      {/* Header */}
      <header className="catalog-header">
        <h2 className="profile-page-title">Perfil</h2>
        <div className="search-input-wrapper" style={{ width: 300 }}>
          <Search size={16} className="search-icon" />
          <input type="text" placeholder="Buscar no santuário..." />
        </div>
        <div className="header-actions">
          <Settings size={18} className="icon-btn" />
          <LogOut size={18} className="icon-btn" title="Sair" onClick={handleSignOut} style={{ cursor: 'pointer' }} />
          <div className="user-avatar-sm" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700 }}>
            {avatarLetter}
          </div>
        </div>
      </header>

      <div className="profile-body">

        {/* ── Top Grid ── */}
        <div className="profile-top-grid">

          {/* User Card */}
          <div className="user-card">
            <div className="user-card-row">
              <div className="avatar-wrap">
                <div className="avatar-img profile-avatar-letter">{avatarLetter}</div>
                <button className="avatar-edit"><Edit2 size={10} /></button>
              </div>
              <div className="user-info">
                <div className="user-name-row">
                  <h1>{displayName}</h1>
                  <button className="edit-btn">Editar Perfil</button>
                </div>
                <p className="user-sub">{displayEmail}</p>
                <div className="user-tags">
                  <span className="tag">LEITOR</span>
                  {user ? <span className="tag tag-active">ATIVO</span> : null}
                </div>
              </div>
            </div>
            <p className="user-bio">
              Bem-vindo ao seu santuário pessoal, <strong>{displayName}</strong>. Acompanhe suas leituras, curadoria de favoritos e explore o arquivo digital.
            </p>
          </div>

          {/* Stat Cards */}
          <div className="stat-card">
            <h2>42</h2>
            <p>LIVROS<br />LIDOS</p>
          </div>
          <div className="stat-card">
            <h2>1,2k</h2>
            <p>HORAS DE<br />LEITURA</p>
          </div>

          {/* Streak */}
          <div className="streak-card">
            <div className="streak-header">
              <span>Sequência de Leitura</span>
              <span className="streak-value">12 DIAS</span>
            </div>
            <div className="streak-bar">
              <div className="fill" style={{ width: '70%' }}></div>
            </div>
          </div>
        </div>

        {/* ── Currently Reading ── */}
        <div className="section-block">
          <h2 className="section-label"><BookOpen size={18} /> Lendo Agora</h2>
          <div className="reading-cards-grid">
            {currentlyReading.map(book => (
              <div key={book.id} className="reading-card" onClick={() => navigate(`/leitor/${book.id}`)}>
                <div className={`book-cover ${book.coverClass}`}></div>
                <div className="reading-info">
                  <span className="cat-category-sm">{book.category}</span>
                  <h3>{book.title}</h3>
                  <p>{book.author}</p>
                  <div className="reading-progress-row">
                    <div className="prog-labels">
                      <span>{book.pct}% concluído</span>
                      <span>{book.pagesLeft} páginas restantes</span>
                    </div>
                    <div className="streak-bar">
                      <div className="fill" style={{ width: `${book.pct}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Three Lists ── */}
        <div className="lists-grid">
          {/* Favorites */}
          <div className="list-col">
            <div className="list-header">
              <h3>Favoritos</h3>
              <Star size={16} className="list-icon" />
            </div>
            {favorites.map((b, i) => (
              <div key={i} className="list-item">
                <div>
                  <h4>{b.title}</h4>
                  <p>{b.author}</p>
                </div>
                <ArrowRight size={14} className="list-arrow" />
              </div>
            ))}
          </div>

          {/* Finished */}
          <div className="list-col">
            <div className="list-header">
              <h3>Concluídos</h3>
              <CheckCircle2 size={16} className="list-icon" />
            </div>
            {finishedBooks.map((b, i) => (
              <div key={i} className="list-item">
                <div>
                  <h4>{b.title}</h4>
                  <p>{b.author}</p>
                </div>
                <span className="list-date">{b.date}</span>
              </div>
            ))}
          </div>

          {/* To Read */}
          <div className="list-col">
            <div className="list-header">
              <h3>Para Ler</h3>
              <BookMarked size={16} className="list-icon" />
            </div>
            {toRead.map((b, i) => (
              <div key={i} className="list-item">
                <div>
                  <h4>{b.title}</h4>
                  <p>{b.author}</p>
                </div>
                <Plus size={16} className="list-plus" />
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Footer */}
      <footer className="catalog-footer">
        <p>© 2024 Atelier Digital. Todos os direitos reservados.</p>
        <div className="footer-links">
          <a href="#">Termos de Uso</a>
          <a href="#">Privacidade</a>
          <a href="#">Acesso Institucional</a>
          <a href="#">Suporte</a>
        </div>
      </footer>
    </div>
  );
};

export default Profile;
