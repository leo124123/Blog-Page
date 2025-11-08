import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';

function Header() {
  const [showSearch, setShowSearch] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    const header = document.querySelector('.header');

    const handleScroll = () => {
      if (window.scrollY > 10) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="header">
        <div className="header__container">
          <div className="header__logo">
            <Img />
          </div>

          <nav className="header__nav">
            <ul>
              <li><a className="active" href="/">Home</a></li>
              <li><a href="/">About &amp; mission</a></li>
              <li><a href="/">All posts</a></li>
              <li><a href="/">Topics</a></li>
              <li><a href="/">Membership</a></li>
            </ul>
          </nav>

          <div className="header__actions">
            {/* Botón de búsqueda */}
            <button
              className="header__icon-btn"
              onClick={() => setShowSearch((prev) => !prev)}
            >
              {showSearch ? <X /> : <Search />}
            </button>

            {/* Botón de login */}
            <button 
              className="header__login-btn"
              onClick={() => setShowLogin(true)}
            >
              Log In
            </button>

            <button className="header__subscribe-btn">Subscribe</button>
          </div>
        </div>
      </header>

      <SubNav />

      {/* Overlay de búsqueda */}
      {showSearch && (
        <div className="search-overlay-wrapper" onClick={() => setShowSearch(false)}>
          <div className="search-overlay" onClick={(e) => e.stopPropagation()}>
            <input
              type="text"
              placeholder="Search posts, tags and authors"
              autoFocus
            />
          </div>
        </div>
      )}

      {/* Modal de login */}
      {showLogin && (
        <div className="modal-overlay" onClick={() => setShowLogin(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal__close" onClick={() => setShowLogin(false)}>
              <X />
            </button>
            <div className="modal__content">
              <img src="./public/img/imgi_1_everyday-ux-18.png" alt="Logo" className="modal__logo" />
              <h2>Sign in</h2>
              <form>
                <label>Email</label>
                <input type="email" placeholder="jamie@example.com" required />
                <button type="submit" className="modal__btn">Continue</button>
              </form>
              <p className="modal__footer">
                Don’t have an account? <a href="#">Sign up</a>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function SubNav() {
  return (
    <nav className="subnav">
      <ul className="subnav__list">
        <li><a href="#">AI</a></li>
        <li><a href="#">Career</a></li>
        <li><a href="#">Collaboration</a></li>
        <li><a href="#">Design process</a></li>
        <li><a href="#">Emotional intelligence</a></li>
        <li><a href="#">Figma</a></li>
        <li><a href="#">Leadership</a></li>
        <li><a href="#">Mindset</a></li>
        <li><a href="#">Popular</a></li>
      </ul>
    </nav>
  );
}

function Img() {
  return (
    <div className="header__brand">
      <img src="./public/img/imgi_1_everyday-ux-18.png" alt="Logo" />
    </div>
  );
}

export default Header;