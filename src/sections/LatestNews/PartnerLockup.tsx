import elsquareLogo from '../../assets/elsquare-logo-dark.png';
import eipicoLogo from '../../assets/eipico-logo.png';

export function PartnerLockup({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`partner-lockup${compact ? ' partner-lockup--compact' : ''}`} aria-label="E SQUARE and EIPICO">
      <div className="partner-lockup__logos">
        <img className="partner-lockup__elsquare" src={elsquareLogo} alt="E SQUARE" />
        <span className="partner-lockup__connector" aria-hidden="true">×</span>
        <span className="partner-lockup__eipico-wrap"><img className="partner-lockup__eipico" src={eipicoLogo} alt="EIPICO" /></span>
      </div>
      <span className="partner-lockup__caption">CONNECTED OPERATIONS PROGRAM</span>
    </div>
  );
}
