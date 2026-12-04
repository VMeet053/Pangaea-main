import { ArrowUp, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { useSiteContent } from "../cms/SiteContent";
import "./Footer.css";

export default function Footer() {
  const { footer } = useSiteContent("site");
  const { email, phones, officeAddress } = useSiteContent("contact");

  return (
    <footer className="pathways-footer">
      <div className="pathways-footer-inner">
        <div className="pathways-footer-columns">
          <div className="pathways-footer-brand">
            <Link to="/"><img src={footer.logoLight} alt="Pangaea Pathways home" /></Link>
            <p>Guidance for university admissions, studying abroad and preparing student visa documents.</p>
            {footer.instagramUrl && footer.instagramUrl !== "#" && (
              <a className="pathways-footer-social" href={footer.instagramUrl}><Instagram size={17} /> Instagram</a>
            )}
          </div>
          <nav aria-label="Footer navigation">
            <h2>Explore</h2>
            <Link to="/">Home</Link>
            <Link to="/about-us">About us</Link>
            <Link to="/blogs">Blogs</Link>
            <Link to="/contact">Contact us</Link>
          </nav>
          <nav aria-label="Footer services">
            <h2>Student services</h2>
            <Link to="/partnered-universities">Partner universities</Link>
            <Link to="/course">Find a course</Link>
            <Link to="/pte">PTE preparation</Link>
            <Link to="/free-counselling">Free counselling</Link>
          </nav>
          <address>
            <h2>Contact</h2>
            {phones.split("\n").map((phone) => phone.trim()).filter(Boolean).map((phone) => (
              <a key={phone} href={`tel:${phone.replace(/[^+\d]/g, "")}`}><Phone size={16} /> {phone}</a>
            ))}
            {email && <a href={`mailto:${email}`}><Mail size={16} /> {email}</a>}
            {officeAddress && <p><MapPin size={16} /><span>{officeAddress}</span></p>}
          </address>
        </div>
        <div className="pathways-footer-bottom">
          <p>© {new Date().getFullYear()} Pangaea Pathways</p>
          <div>
            <Link to="/privacy-policy">{footer.privacyLabel}</Link>
            <Link to="/terms">{footer.termsLabel}</Link>
            <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}><ArrowUp size={18} /></button>
          </div>
        </div>
        <div className="pathways-footer-wordmark" aria-hidden="true">Pangaea Pathways</div>
      </div>
    </footer>
  );
}
