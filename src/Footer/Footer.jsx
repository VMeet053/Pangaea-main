import { ArrowUp, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { useSiteContent } from "../cms/SiteContent";
import "./Footer.css";

function FooterLinks({ heading, links }) {
  return (
    <nav aria-label={heading}>
      <h2>{heading}</h2>
      {Object.entries(links).map(([id, link]) => (
        link?.label && link?.path && <Link key={id} to={link.path}>{link.label}</Link>
      ))}
    </nav>
  );
}

export default function Footer() {
  const { footer } = useSiteContent("site");
  const { email, phones, officeAddress } = useSiteContent("contact");

  return (
    <footer className="pathways-footer">
      <div className="pathways-footer-inner">
        <div className="pathways-footer-columns">
          <div className="pathways-footer-brand">
            <Link to="/"><img src={footer.logoLight} alt={footer.brandName + " home"} /></Link>
            <p>{footer.description}</p>
            {footer.instagramUrl && footer.instagramUrl !== "#" && (
              <a className="pathways-footer-social" href={footer.instagramUrl}><Instagram size={17} aria-hidden="true" /> {footer.instagramLabel}</a>
            )}
          </div>
          <FooterLinks heading={footer.exploreHeading} links={footer.exploreLinks} />
          <FooterLinks heading={footer.servicesHeading} links={footer.serviceLinks} />
          <address>
            <h2>{footer.contactHeading}</h2>
            {phones.split("\n").map((phone) => phone.trim()).filter(Boolean).map((phone) => (
              <a key={phone} href={`tel:${phone.replace(/[^+\d]/g, "")}`}><Phone size={16} /> {phone}</a>
            ))}
            {email && <a href={`mailto:${email}`}><Mail size={16} /> {email}</a>}
            {officeAddress && <p><MapPin size={16} /><span>{officeAddress}</span></p>}
          </address>
        </div>
        <div className="pathways-footer-bottom">
          <p>{footer.copyright.replaceAll("{year}", String(new Date().getFullYear()))}</p>
          <div>
            <Link to={footer.privacyPath}>{footer.privacyLabel}</Link>
            <Link to={footer.termsPath}>{footer.termsLabel}</Link>
            <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}><ArrowUp size={18} /></button>
          </div>
        </div>
        <div className="pathways-footer-wordmark" aria-hidden="true">{footer.brandName}</div>
      </div>
    </footer>
  );
}
