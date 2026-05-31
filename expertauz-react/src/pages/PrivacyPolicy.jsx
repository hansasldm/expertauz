import '../styles/PrivacyPolicy.css';

export default function PrivacyPolicy() {
  return (
    <main>
      <section className="privacy-hero">
        <div className="privacy-hero__container">
          <h1>Privacy Policy</h1>
          <p className="privacy-hero__subtitle">Your Trusted Partner for NDIS Plan Management in Australia</p>
        </div>
      </section>

      <section className="privacy-content section">
        <div className="privacy-content__container">
          <p className="privacy-intro">Managing your NDIS funding can be time-consuming and confusing. At Expert Auz Plan Management, we take the stress out of it. We're a registered NDIS Plan Management provider, here to help participants, carers, and support coordinators handle the financial side of NDIS plans with speed, accuracy, and transparency.</p>
          <p className="privacy-intro" style={{ marginBottom: 40 }}>Our service is 100% funded by the NDIS, so there are no out-of-pocket costs for you.</p>

          <div className="privacy-block">
            <h2>Ensuring your privacy is protected</h2>
            <p>Expert Auz Plan Management (“we”, “our”, “us”) is committed to protecting the privacy of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website https://www.expertauzplanmanagement.com.au or use our NDIS plan management services.</p>
            <p>We are bound by the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs). We respect the confidentiality of your information and are dedicated to ensuring your privacy is protected.</p>
          </div>

          <div className="privacy-block">
            <h2>What Information We Collect</h2>
            <p>We may collect the following types of personal information from you to provide our services effectively:</p>
            <ul>
              <li><strong>Identity Information:</strong> Your full name, date of birth, and NDIS participant number.</li>
              <li><strong>Contact Information:</strong> Your address, email address, and phone numbers.</li>
              <li><strong>NDIS Plan Details:</strong> Information about your NDIS plan, including start and end dates, funding categories, and your stated goals.</li>
              <li><strong>Financial Information:</strong> Bank account details for direct debit or refund purposes, and invoices from your service providers that contain your name and the services provided to you.</li>
              <li><strong>Communication Data:</strong> Records of your interactions with us, including phone calls, emails, and online forms you submit.</li>
              <li><strong>Website Usage Data:</strong> Information collected automatically via cookies and similar technologies when you visit our website, such as your IP address, browser type, and pages visited.</li>
            </ul>
          </div>

          <div className="privacy-block">
            <h2>How We Collect Your Information</h2>
            <p>We collect information in the following ways:</p>
            <ul>
              <li><strong>Directly from You:</strong> When you fill out our online registration form, contact us by phone or email, or provide us with a copy of your NDIS plan.</li>
              <li><strong>From Third Parties:</strong> From your authorised representatives (like family members or carers) acting on your behalf, or from your NDIS service providers when they send us invoices for payment.</li>
              <li><strong>Automatically:</strong> Through cookies and other tracking technologies when you browse our website.</li>
            </ul>
            <p className="privacy-promise">💙 <strong>Our promise:</strong> We only collect information that is necessary to manage your NDIS plan effectively and with care.</p>
          </div>

          <div className="privacy-block">
            <h2>How We Use Your Information</h2>
            <p>We use your personal information for the following purposes:</p>
            <ul>
              <li>To provide you with our NDIS plan management services, which includes:<br />
                - Validating and paying invoices to your service providers.<br />
                - Tracking your budget and managing your NDIS funds.<br />
                - Providing you with monthly statements and real-time budget updates.
              </li>
              <li>To communicate with you about your plan, answer your questions, and provide customer support.</li>
              <li>To comply with our legal and regulatory obligations under the National Disability Insurance Scheme (NDIS).</li>
              <li>To improve our website, services, and the overall user experience.</li>
              <li>To respond to your enquiries and provide you with information you have requested.</li>
            </ul>
          </div>

          <div className="privacy-block">
            <h2>Disclosure of Your Information</h2>
            <p>We may share your information with the following parties, and only for the purposes described in this policy:</p>
            <ul>
              <li><strong>Your NDIS Service Providers:</strong> To validate and pay invoices on your behalf.</li>
              <li><strong>The National Disability Insurance Agency (NDIA):</strong> As required for reporting, auditing, and compliance with NDIS rules.</li>
              <li><strong>Our Professional Advisers:</strong> Including accountants, lawyers, and auditors, where necessary for business operations.</li>
              <li><strong>Third-Party Service Providers:</strong> IT support, data storage providers, and software platforms who assist us in running our business. These providers are contractually obligated to protect your data and use it only for the services we request.</li>
            </ul>
            <p>We will <strong>never</strong> sell, trade, or rent your personal information to others for their marketing purposes.</p>
          </div>

          <div className="privacy-block">
            <h2>Data Security</h2>
            <p>We take the security of your personal information seriously. We have implemented reasonable physical, electronic, and managerial procedures to safeguard and secure the information we collect. These measures include secure servers, access controls, and data encryption. However, please be aware that no method of transmission over the Internet or method of electronic storage is 100% secure.</p>
          </div>

          <div className="privacy-block">
            <h2>Data Retention</h2>
            <p>We will retain your personal information for as long as necessary to provide you with services and to comply with our legal obligations (such as record-keeping requirements under NDIS legislation). When your information is no longer needed, we will take reasonable steps to destroy or permanently de-identify it.</p>
          </div>

          <div className="privacy-block">
            <h2>Access and Correction</h2>
            <p>You have the right to request access to the personal information we hold about you and to request its correction if you believe it is inaccurate, out-of-date, incomplete, irrelevant, or misleading. To make a request, please contact us. We will respond to your request within a reasonable period.</p>
          </div>

          <div className="privacy-block">
            <h2>Cookies and Website Analytics</h2>
            <p>Our website may use “cookies” and similar tracking technologies to enhance your browsing experience and analyse site traffic. A cookie is a small file placed on your device's hard drive. You can set your browser to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable or refuse cookies, please note that some parts of this website may become inaccessible or not function properly.</p>
            <p>We may use third-party analytics tools (such as Google Analytics) to collect information about your use of our website. This information helps us improve our site and your experience.</p>
          </div>

          <div className="privacy-block">
            <h2>Changes to This Privacy Policy</h2>
            <p>We may update this Privacy Policy from time to time to reflect changes in our practices or relevant laws. Any changes will be posted on this page with an updated effective date. We encourage you to review this policy periodically to stay informed about how we are protecting your information.</p>
          </div>

        </div>
      </section>
    </main>
  );
}
