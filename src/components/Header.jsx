
import logoIcon from "../assets/images/logoImg.png";


function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <img src={logoIcon} width={60} alt="Logo" className="logo-img" />
        </div>
        <nav>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;