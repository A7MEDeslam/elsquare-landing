import dividerMark from '../assets/elsquare-divider-mark.png';

export function SectionDivider() {
  return (
    <div className="section-divider" aria-hidden="true">
      <span className="section-divider__line" />
      <img className="section-divider__mark" src={dividerMark} alt="" />
      <span className="section-divider__line" />
    </div>
  );
}
