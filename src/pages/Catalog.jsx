import React, { useState } from 'react';
import { Search, Settings, LogOut, Bookmark, ArrowRight } from 'lucide-react';
import './Catalog.css';
import { useNavigate } from 'react-router-dom';

const categories = ['TODAS AS COLEÇÕES', 'FILOSOFIA', 'LITERATURA', 'CIÊNCIA', 'TEOLOGIA', 'ESTÉTICA'];

const books = [
  { id: 1, category: 'FILOSOFIA',  title: 'Meditações',             author: 'Marco Aurélio',     progress: 20, action: 'LER AGORA' },
  { id: 2, category: 'CIÊNCIA',    title: 'A Ordem do Tempo',       author: 'Carlo Rovelli',      progress: 40, action: 'CONTINUAR' },
  { id: 3, category: 'LITERATURA', title: 'Ficções',                 author: 'Jorge Luis Borges',  progress: 0,  action: 'LER AGORA' },
  { id: 4, category: 'TEOLOGIA',   title: 'Confissões',              author: 'Santo Agostinho',    progress: 0,  action: 'LER AGORA' },
  { id: 5, category: 'CIÊNCIA',    title: 'Uma Breve História do Tempo', author: 'Stephen Hawking', progress: 0, action: 'LER AGORA' },
  { id: 6, category: 'FILOSOFIA',  title: 'Além do Bem e do Mal',   author: 'Friedrich Nietzsche', progress: 0, action: 'LER AGORA' },
];

const staffPick = {
  category: 'ESCOLHA DA CURADORIA',
  title: 'A Terra Devastada',
  author: 'T.S. Eliot',
  desc: 'Uma obra fundamental da poesia Modernista, explorando temas de desilusão e fragmentação no mundo moderno.',
};

const Catalog = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('TODAS AS COLEÇÕES');
  const [search, setSearch] = useState('');

  const filtered = books.filter(b => {
    const matchCat = activeCategory === 'TODAS AS COLEÇÕES' || b.category === activeCategory;
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) ||
                        b.author.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="catalog-page">
      {/* Header */}
      <header className="catalog-header">
        <div className="search-input-wrapper">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Buscar no acervo..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="header-actions">
          <Settings size={18} className="icon-btn" />
          <LogOut size={18} className="icon-btn" />
          <div className="user-avatar-sm"></div>
        </div>
      </header>

      <div className="catalog-body">
        {/* Category Pills */}
        <div className="category-pills">
          {categories.map(cat => (
            <button
              key={cat}
              className={`pill ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid + Staff Pick */}
        <div className="catalog-layout">
          <div className="catalog-grid">
            {filtered.map(book => (
              <div key={book.id} className="cat-card" onClick={() => navigate(`/leitor/${book.id}`)}>
                <div className="cat-card-top">
                  <span className="cat-category">{book.category}</span>
                  <Bookmark size={14} className="bookmark-btn" />
                </div>
                <h3 className="cat-title">{book.title}</h3>
                <p className="cat-author">{book.author}</p>
                <div className="cat-footer">
                  <div className="cat-progress-bar">
                    <div className="fill" style={{ width: `${book.progress}%` }}></div>
                  </div>
                  <button className="cat-action">
                    {book.action} <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Staff Pick */}
          <div className="staff-pick-card">
            <span className="staff-label">ESCOLHA DA CURADORIA</span>
            <h2 className="staff-title">{staffPick.title}</h2>
            <p className="staff-author">{staffPick.author}</p>
            <p className="staff-desc">{staffPick.desc}</p>
            <button className="btn-open-manuscript" onClick={() => navigate('/leitor/7')}>
              ABRIR MANUSCRITO
            </button>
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

export default Catalog;
