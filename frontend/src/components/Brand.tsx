import logoImage from "../logo.svg";

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Memori home">
      <img className="brand-wolf" src={logoImage} alt="" aria-hidden="true" />
      <span className="brand-copy">
        <span className="brand-name">Memori</span>
        <span className="brand-tagline">One system for a lifetime</span>
      </span>
    </a>
  );
}
