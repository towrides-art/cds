import Copyright from "./common/copyright";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer--inner">
        <div className="footer--top"></div>
        <div className="footer--bottom">
          <div className="app-container">
            <Copyright />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
