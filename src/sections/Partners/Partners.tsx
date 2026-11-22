import type { CSSProperties } from 'react';

import amanExchange from '../../assets/partners/aman-exchange-logo.png';
import cocaCola from '../../assets/partners/coca-cola-logo.png';
import eipico from '../../assets/partners/eipico-logo.png';
import elsewedyElectric from '../../assets/partners/elsewedy-electric-logo.png';
import foodCompany from '../../assets/partners/food-company-logo.png';
import hikma from '../../assets/partners/hikma-logo.png';
import imtenan from '../../assets/partners/imtenan-logo.png';
import juhayna from '../../assets/partners/juhayna-logo.png';
import masterGas from '../../assets/partners/master-gas-logo.png';
import ministryCommunications from '../../assets/partners/ministry-communications-logo.png';
import ministryDefense from '../../assets/partners/ministry-of-defense-logo.png';
import ministryTradeIndustry from '../../assets/partners/ministry-trade-industry-logo.png';
import ministryTransport from '../../assets/partners/ministry-transport-logo.png';
import nationalGas from '../../assets/partners/national-gas-logo.png';
import orientalWeavers from '../../assets/partners/oriental-weavers-logo.png';
import partnerEleven from '../../assets/partners/partner-11-logo.png';
import raya from '../../assets/partners/raya-logo.png';
import royalChemicals from '../../assets/partners/royal-chemicals-logo.png';
import sekem from '../../assets/partners/sekem-logo.png';
import smcMechanical from '../../assets/partners/smc-mechanical-logo.png';
import tannmia from '../../assets/partners/tannmia-logo.png';
import taqaPetroleum from '../../assets/partners/taqa-petroleum-logo.png';
import wadiFood from '../../assets/partners/wadi-food-logo.png';
import wadiGroup from '../../assets/partners/wadi-group-logo.png';

const partners = [
  { name: 'Wadi Food', asset: wadiFood, color: '#3a8b45' },
  { name: 'Imtenan', asset: imtenan, color: '#7b9b2b' },
  { name: 'Juhayna', asset: juhayna, color: '#d9652d' },
  { name: 'Elsewedy Electric', asset: elsewedyElectric, color: '#1d75bc' },
  { name: 'EIPICO', asset: eipico, color: '#1d5eaa' },
  { name: 'National Gas Distribution Company', asset: nationalGas, color: '#227c6a' },
  { name: 'Oriental Weavers', asset: orientalWeavers, color: '#b22035' },
  { name: 'Hikma', asset: hikma, color: '#138277' },
  { name: 'Wadi Group', asset: wadiGroup, color: '#477e3a' },
  { name: 'Royal Chemicals', asset: royalChemicals, color: '#9a6b37' },
  { name: 'Partner', asset: partnerEleven, color: '#415d87' },
  { name: 'TAQA Petroleum', asset: taqaPetroleum, color: '#ec7628' },
  { name: 'Ministry of Trade and Industry', asset: ministryTradeIndustry, color: '#3d6596' },
  { name: 'Master Gas', asset: masterGas, color: '#2b68ac' },
  { name: 'Food Company', asset: foodCompany, color: '#b78847' },
  { name: 'Ministry of Transport', asset: ministryTransport, color: '#2e7198' },
  { name: 'RAYA', asset: raya, color: '#2564a7' },
  { name: 'SMC Mechanical', asset: smcMechanical, color: '#3b5b79' },
  { name: 'SEKEM', asset: sekem, color: '#579347' },
  { name: 'Tanmia', asset: tannmia, color: '#3f8b61' },
  { name: 'Ministry of Communications and Information Technology', asset: ministryCommunications, color: '#2f6fb0' },
  { name: 'Aman Exchange', asset: amanExchange, color: '#df9b2d' },
  { name: 'Coca-Cola', asset: cocaCola, color: '#e21c2b' },
  { name: 'Ministry of Defense', asset: ministryDefense, color: '#8c2d38' },
];

export function Partners() {
  const renderPartners = (hidden = false) => partners.map((partner) => (
    <article
      className="partner-logo-card"
      key={`${hidden ? 'duplicate-' : ''}${partner.name}`}
      style={{ '--partner-color': partner.color } as CSSProperties}
      aria-hidden={hidden}
    >
      <img src={partner.asset} alt={hidden ? '' : partner.name} loading="lazy" />
    </article>
  ));

  return (
    <section className="partners-section" id="partners" aria-labelledby="partners-title">
      <div className="partners-section__inner">
        <div className="partners-section__heading">
          <h2 id="partners-title">Built for brands that deliver</h2>
          <p>Trusted by teams building what comes next.</p>
        </div>

        <div className="partners-marquee" aria-label="EL2 Labs partners">
          <div className="partners-track">
            {renderPartners()}
            {renderPartners(true)}
          </div>
        </div>
      </div>
    </section>
  );
}
