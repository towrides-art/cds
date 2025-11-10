import Logo from "./common/logo";
import Navigation from "./common/navigation";
import ToggleMenu from "./client/menu-toggle";
const Header = () => {
  return (
    <header className="header" id="header">
      <div className="header--inner">
        <div className="header--wrap">
          <div className="header--logo">
            <Logo />
          </div>
          <div className="header--navigation">
            <Navigation />
            <ToggleMenu />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
