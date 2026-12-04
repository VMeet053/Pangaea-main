import React from "react";
import "./PrivacyPolice.css";
import { useSiteContent } from "../../cms/SiteContent";

const PrivacyPolicy = () => {
  const content = useSiteContent("privacy-policy");
  if (content.body.trim()) return <div className="privacy-container"><div className="privacy-wrapper"><h1>{content.title}</h1><article className="cms-rich-content" style={{ whiteSpace: "pre-line", lineHeight: 1.8 }}>{content.body}</article></div></div>;
  return (
    <div className="privacy-container">
      <div className="privacy-wrapper">

        <h1>{content.title}</h1>
        <h2>Pangaea Pathways Pty Ltd</h2>

        <h3>General</h3>
        <p>
          At Pangaea Pathways Pty Ltd (“Pangaea Pathways”, “we”, “our”, “us”), 
          we respect your privacy and are committed to protecting the Personal Information you provide to us.
        </p>

        <p>
          This Privacy Policy explains how we collect, use, store, disclose and protect your Personal Information 
          when you access our website or use our services, including migration assistance, student visa processing, 
          temporary and permanent visa services, education counselling, and related support services.
        </p>

        <p>
          By using our website or engaging our services, you consent to the collection and use of your information 
          in accordance with this Privacy Policy.
        </p>

        <p>admin@pangaeapathways.com.au</p>

        <p>
          Pangaea Pathways complies with the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs).
        </p>

        <h3>Children’s Privacy</h3>
        <p>
          Our services are not directed to individuals under the age of 18 without parental or guardian consent. 
          We do not knowingly collect Personal Information from minors without appropriate consent.
        </p>

        <h3>Information We Collect</h3>
        <h4>Personal Information</h4>
        <ul>
          <li>Full name</li>
          <li>Date of birth</li>
          <li>Contact details</li>
          <li>Passport details</li>
          <li>Visa history</li>
          <li>Educational qualifications</li>
          <li>Employment history</li>
          <li>Financial documents</li>
          <li>English language test results</li>
          <li>Identity documents</li>
          <li>Health and character documents</li>
        </ul>

        <h3>Sensitive Information</h3>
        <ul>
          <li>Health information</li>
          <li>Police clearances</li>
          <li>Biometric information</li>
          <li>Financial records</li>
        </ul>

        <h3>Third Party Information</h3>
        <p>
          You confirm that you have obtained consent when providing information about family members or others.
        </p>

        <h3>Payment Information</h3>
        <p>
          We do not store full credit card details. Payments are processed via secure third-party providers.
        </p>

        <h3>Website Usage Information</h3>
        <ul>
          <li>IP address</li>
          <li>Browser type</li>
          <li>Device information</li>
          <li>Pages visited</li>
          <li>Time spent</li>
        </ul>

        <h3>Cookies and Tracking Technologies</h3>
        <p>
          Cookies help improve functionality and user experience. You can disable them in browser settings.
        </p>

        <h3>How We Use Your Information</h3>
        <ul>
          <li>Provide consultancy services</li>
          <li>Process visa applications</li>
          <li>Communicate with authorities</li>
          <li>Respond to enquiries</li>
          <li>Process payments</li>
        </ul>

        <h3>Disclosure of Personal Information</h3>
        <ul>
          <li>Department of Home Affairs</li>
          <li>Education institutions</li>
          <li>Assessing authorities</li>
          <li>Professional advisors</li>
        </ul>

        <h3>Overseas Disclosure</h3>
        <p>
          Information may be shared with overseas institutions with proper safeguards.
        </p>

        <h3>Data Security</h3>
        <p>
          We protect your data from unauthorised access, loss, or misuse.
        </p>

        <h3>Data Retention</h3>
        <p>
          Data is retained as required for legal and service purposes.
        </p>

        <h3>Access and Correction</h3>
        <p>
          You can request access or correction within 30 days.
        </p>

        <h3>Marketing Communications</h3>
        <p>
          You may opt out anytime from marketing updates.
        </p>

        <h3>Investigation and Legal Disclosure</h3>
        <p>
          Information may be disclosed if required by law.
        </p>

        <h3>Changes to This Privacy Policy</h3>
        <p>
          This policy may be updated from time to time.
        </p>

        <h3>Contact Us</h3>
        <p>
          Pangaea Pathways Pty Ltd <br />
          Email: admin@pangaeapathways.com.au <br />
          Address: Office no.156, OPERA BUSINESS HUB, Surat, Gujarat
        </p>

      </div>
    </div>
  );
};

export default PrivacyPolicy;
