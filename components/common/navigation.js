import Link from "next/link";

const Navigation = () => {
  return (
    <nav className="nav" id="main--navigation">
      <ul className="menu">
        <li className="menu--item">
          <Link href={`/`} className="menu--link">{`Home`}</Link>
        </li>
        <li className="menu--item">
          <Link
            href={`#our-services`}
            className="menu--link"
          >{`Our Services`}</Link>
        </li>
        <li className="menu--item">
          <Link href={`#team`} className="menu--link">{`Team`}</Link>
        </li>
        <li className="menu--item">
          <Link href={`#why-us`} className="menu--link">{`Why Us`}</Link>
        </li>
        <li className="menu--item">
          <Link
            href={`#partnering-process`}
            className="menu--link"
          >{`Partnering Process`}</Link>
        </li>
        <li className="menu--item">
          <Link
            href={`#deal-experience`}
            className="menu--link"
          >{`Deal Experience`}</Link>
        </li>
        <li className="menu--item">
          <Link href={`#news`} className="menu--link">{`News`}</Link>
        </li>
        <li className="menu--item">
          <Link href={`#contact`} className="menu--link">{`Contact Us`}</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
