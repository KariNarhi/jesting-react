import "./styles.scss";
import Logo from "../../assets/graphics/logo192.png";

const Header = () => {
  return (
    <header className="app-nav" data-test="headerComponent">
      <div className="wrap">
        <div className="logo">
          <img data-test="logoIMG" src={Logo} alt="Logo" />
        </div>
        <span className="navbar-brand">Jesting React</span>
      </div>
    </header>
  );
};

export default Header;
