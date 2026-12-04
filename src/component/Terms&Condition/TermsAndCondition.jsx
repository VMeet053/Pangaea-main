import React from "react";
import "./TermsAndCondition.css";
import { useSiteContent } from "../../cms/SiteContent";

const TermsAndCondition = () => {
  const content = useSiteContent("terms");
  if (content.body.trim()) return <div className="terms-container"><div className="terms-wrapper"><h1>{content.title}</h1><article className="cms-rich-content" style={{ whiteSpace: "pre-line", lineHeight: 1.8 }}>{content.body}</article></div></div>;
  return (
    <div className="terms-container">
      <div className="terms-wrapper">

        <h1>{content.title}</h1>
        <h2>Pangaea Pathways Pty Ltd</h2>

        <p>
          Welcome to www.pangaeapathways.com.au (the “Website”), operated by
          Pangaea Pathways Pty Ltd (“Pangaea Pathways”, “we”, “our”, “us”).
        </p>

        <p>
          These Terms and Conditions (“Terms”, “User Agreement”, or “Agreement”)
          constitute a legally binding agreement between you (“User”, “you”, “your”)
          and Pangaea Pathways Pty Ltd governing your access to and use of our Website and services.
        </p>

        <p>
          By accessing, browsing, or using our Website and/or services, you agree to be legally bound
          by these Terms, our Privacy Policy, and any other policies published on our Website.
          If you do not agree with these Terms, you must not use this Website.
        </p>

        <p>
          These Terms are enforceable under applicable Australian laws, including laws relating to
          electronic transactions and digital agreements. No physical signature is required.
        </p>

        <hr />

        <h3>1. Services</h3>

        <p>
          Through this Website, Pangaea Pathways provides information and consultancy services relating to:
        </p>

        <ul>
          <li>Student visas</li>
          <li>Temporary visas</li>
          <li>Permanent residency visas</li>
          <li>Skills assessment guidance</li>
          <li>University and college admissions</li>
          <li>Migration consultation services</li>
          <li>Related education and visa support services</li>
        </ul>

        <p>
          Information provided on the Website is for general guidance only and does not constitute legal advice
          unless provided through a formal client agreement.
        </p>

        <p>
          We may communicate with you via email, phone, SMS, or other electronic means regarding your enquiry,
          service updates, reminders, or promotional materials. By submitting your contact details,
          you consent to such communication.
        </p>

        <hr />

        <h3>2. Eligibility</h3>

        <p>
          You must be at least 18 years old and legally capable of entering into binding contracts
          under Australian law to use our services.
        </p>

        <p>
          If you are acting on behalf of another person (such as a dependent or family member),
          you confirm that you are legally authorised to do so.
        </p>

        <p>We reserve the right to refuse service at our discretion.</p>

        <hr />

        <h3>3. Use of Website</h3>

        <p>You agree not to:</p>

        <ul>
          <li>Use the Website for unlawful purposes</li>
          <li>Provide false, misleading, or incomplete information</li>
          <li>Copy, distribute, or reproduce Website content without written permission</li>
          <li>Use automated tools (robots, scrapers, etc.) to extract Website data</li>
          <li>Attempt to interfere with Website security or functionality</li>
        </ul>

        <p>
          Unauthorised use may result in termination of access and potential legal action.
        </p>

        <hr />

        <h3>4. Account and Information Accuracy</h3>

        <p>If you provide information through enquiry forms or client intake forms, you agree that:</p>

        <ul>
          <li>All information provided is true and accurate</li>
          <li>You will update us if your information changes</li>
          <li>You understand that incorrect information may affect visa outcomes</li>
        </ul>

        <p>
          Pangaea Pathways is not responsible for adverse outcomes resulting from inaccurate
          or incomplete information supplied by you.
        </p>

        <hr />

        <h3>5. No Guarantee of Visa Outcome</h3>

        <p>You acknowledge and agree that:</p>

        <ul>
          <li>Visa approvals are solely at the discretion of the Department of Home Affairs or relevant authorities.</li>
          <li>We do not guarantee visa approval, faster processing times, or specific outcomes.</li>
          <li>Processing times and requirements may change without notice.</li>
        </ul>

        <p>
          Our role is to provide professional guidance and assistance based on current migration laws
          and information available at the time.
        </p>

        <hr />

        <h3>6. Fees and Payments</h3>

        <p>Service fees will be clearly communicated in writing before engagement.</p>

        <p>By making payment, you agree that:</p>

        <ul>
          <li>You are authorised to use the payment method</li>
          <li>Payments are made voluntarily for agreed services</li>
          <li>
            Government fees, third-party charges, and assessment fees are separate
            from our professional fees unless otherwise stated
          </li>
        </ul>

        <p>
          All fees are subject to the terms stated in your individual Service Agreement or Engagement Letter.
        </p>

        <hr />

        <h3>7. Refund Policy</h3>

        <p>Refunds are governed by the terms outlined in your signed Service Agreement.</p>

        <p>Generally:</p>

        <ul>
          <li>Government fees are non-refundable once lodged.</li>
          <li>
            Third-party fees (e.g., skills assessment bodies, universities, English test providers)
            are subject to their own refund policies.
          </li>
          <li>Professional service fees may be refundable only if stated in writing.</li>
        </ul>

        <p>
          No refunds will be provided for services already delivered unless required
          by Australian Consumer Law.
        </p>

        <hr />

        <h3>8. Third-Party Services</h3>

        <p>Our services may involve third parties such as:</p>

        <ul>
          <li>Department of Home Affairs</li>
          <li>Skills assessment authorities</li>
          <li>Education institutions</li>
          <li>Health examination providers</li>
          <li>English language testing providers</li>
        </ul>

        <p>
          We are not responsible for the acts, omissions, delays, or decisions of third parties.
        </p>

        <hr />

        <h3>9. Disclaimer of Warranties</h3>

        <p>The Website and its content are provided “as is” without warranties of any kind.</p>

        <p>We do not guarantee:</p>

        <ul>
          <li>Website availability without interruption</li>
          <li>Error-free information</li>
          <li>Freedom from viruses or technical issues</li>
        </ul>

        <p>
          Information published on the Website may contain inaccuracies or typographical errors.
          We reserve the right to correct errors at any time.
        </p>

        <hr />

        <h3>10. Limitation of Liability</h3>

        <p>To the maximum extent permitted by law:</p>

        <p>Pangaea Pathways shall not be liable for any:</p>

        <ul>
          <li>Indirect, incidental, or consequential damages</li>
          <li>Loss of income, opportunity, or business</li>
          <li>Visa refusal outcomes</li>
          <li>Delays caused by government authorities</li>
        </ul>

        <p>
          If liability is established, it will not exceed the professional service fees
          paid to Pangaea Pathways for the specific service in question.
        </p>

        <p>
          Nothing in these Terms excludes rights under the Australian Consumer Law.
        </p>

        <hr />

        <h3>11. Submitted Content</h3>

        <p>If you submit documents, testimonials, reviews, or other materials to us:</p>

        <ul>
          <li>You confirm you have the legal right to provide them.</li>
          <li>You grant us permission to use testimonials for marketing purposes (with consent).</li>
        </ul>

        <p>We reserve the right to remove inappropriate content.</p>

        <p>You must not submit:</p>

        <ul>
          <li>False or misleading information</li>
          <li>Defamatory or unlawful material</li>
          <li>Content that infringes third-party intellectual property rights</li>
        </ul>

        <hr />

        <h3>12. Intellectual Property</h3>

        <p>
          All Website content, logos, branding, and materials are the property
          of Pangaea Pathways Pty Ltd unless otherwise stated.
        </p>

        <p>
          You may not copy, reproduce, or distribute our content without written permission.
        </p>

        <hr />

        <h3>13. Indemnity</h3>

        <p>
          You agree to indemnify and hold harmless Pangaea Pathways, its directors,
          employees, and agents from any claims, losses, damages, or expenses arising from:
        </p>

        <ul>
          <li>Your breach of these Terms</li>
          <li>Your violation of any law</li>
          <li>Your misuse of the Website</li>
        </ul>

        <hr />

        <h3>14. Governing Law and Jurisdiction</h3>

        <p>These Terms are governed by the laws of Victoria, Australia.</p>

        <p>
          Any disputes arising in connection with these Terms shall be subject
          to the exclusive jurisdiction of the courts of Victoria, Australia.
        </p>

        <hr />

        <h3>15. Amendments</h3>

        <p>
          We may update these Terms at any time by publishing the revised version on our Website.
        </p>

        <p>
          Your continued use of the Website after updates constitutes acceptance of the revised Terms.
        </p>

        <hr />

        <h3>16. Entire Agreement</h3>

        <p>
          These Terms, together with our Privacy Policy and any written Service Agreement,
          constitute the entire agreement between you and Pangaea Pathways
          regarding Website use and services.
        </p>

        <div className="contact-section">
          <h3>Contact Us</h3>
          <p>Pangaea Pathways Pty Ltd</p>
          <p>Email: admin@pangaeapathways.com.au</p>
          <p>
            Office no.156, OPERA BUSINESS HUB, Lajamni Chowk,
            Maruti Dham Society, Mota Varachha, Surat,
            Gujarat 394101, India
          </p>
        </div>

      </div>
    </div>
  );
};

export default TermsAndCondition;
