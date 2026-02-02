import React, { useState } from 'react';
import styles from './Legals.module.css';

const TermsAndConditions = () => {
  const [activeSection, setActiveSection] = useState(null);
  const [hoveredSection, setHoveredSection] = useState(null);
  const [activePrivacySection, setActivePrivacySection] = useState(null);
  const [hoveredPrivacySection, setHoveredPrivacySection] = useState(null);

  const termsData = [
    {
      id: 'gdpr',
      title: 'General Data Protection Regulations (GDPR)',
      content: `Under GDPR, we ensure that your personal data is processed lawfully, fairly, and transparently. You have the right to access, rectify, or erase your personal data at any time. We implement appropriate technical and organizational measures to ensure a level of security appropriate to the risk of processing your data.

      Data processing activities are conducted with explicit consent where required, and we maintain records of all processing activities. Our privacy practices comply with all applicable data protection laws and regulations.`
    },
    {
      id: 'cookies',
      title: 'Cookies',
      content: `This website uses cookies to enhance user experience and analyze website traffic. Cookies are small text files stored on your device that help us remember your preferences and improve site functionality.

      You can control cookie settings through your browser preferences. Essential cookies are necessary for basic website functionality, while optional cookies help us understand user behavior and optimize our services. By continuing to use this website, you consent to our use of cookies as described in our Cookie Policy.`
    },
    {
      id: 'privacy',
      title: 'Privacy Policies',
      content: `We are committed to protecting your privacy and personal information. This privacy policy explains how we collect, use, and safeguard your data when you visit our website or use our services.

      We collect information you provide directly, such as registration details and communication preferences. We may also collect usage data automatically through cookies and similar technologies. Your information is used to provide services, communicate updates, and improve user experience.

      We do not sell or rent your personal information to third parties. Data sharing occurs only with trusted partners for service provision or as required by law.`
    },
    {
      id: 'hyperlinking',
      title: 'Hyperlinking to Our Content',
      content: `Organizations may link to our website without prior written approval, provided the link does not portray us in a false, misleading, derogatory, or otherwise offensive manner. Links should not suggest any form of approval or endorsement on our part where none exists.

      We reserve the right to request removal of any link to our website that we deem inappropriate. By linking to our content, you agree to indemnify us against any claims arising from your use of the link.`
    },
    {
      id: 'frames',
      title: 'Frames',
      content: `Without prior approval and written permission, you may not create frames around our web pages or use other techniques that alter the visual presentation or appearance of our website in any way.

      Unauthorized framing of our content may result in legal action. We reserve all rights to protect our intellectual property and maintain control over how our content is presented to users.`
    },
    {
      id: 'liability',
      title: 'Content Liability',
      content: `We shall not be held responsible for any content that appears on your website or platform when linking to our content. You agree to protect and defend us against all claims arising from content published on your website.

      Users are responsible for ensuring that their use of our content complies with applicable laws and regulations. We disclaim all liability for any damages or losses resulting from unauthorized use of our content.`
    },
    {
      id: 'rights',
      title: 'Reservation of Rights',
      content: `We reserve the right to request removal of all links or any particular link to our website at any time. You agree to immediately remove all links upon request.

      We also reserve the right to amend these terms and conditions and our linking policy at any time. By continuously linking to our website, you agree to be bound by these linking terms and conditions.`
    },
    {
      id: 'disclaimer',
      title: 'Disclaimer',
      content: `The information on this website is provided on an "as is" basis. We exclude all representations, warranties, and conditions relating to our website and the use of this website to the maximum extent permitted by law.

      We shall not be liable for any damages arising out of or in connection with the use of this website. This includes, without limitation, direct loss, loss of business or profits, or any other indirect or consequential loss.

      Nothing in this disclaimer will exclude or limit our liability for death or personal injury resulting from our negligence or fraud.`
    }
  ];

  const privacyData = [
    {
      id: 'gdpr-privacy',
      title: 'General Data Protection Rules (GDPR)',
      content: `Under GDPR, we are committed to protecting and respecting your privacy. We process your personal data lawfully, fairly, and in a transparent manner. You have rights including access, rectification, erasure, restriction, data portability, and objection to processing.

      We implement appropriate technical and organizational measures to ensure data security. Processing is based on lawful grounds such as consent, contract performance, legal obligations, or legitimate interests. We maintain detailed records of all processing activities.`
    },
    {
      id: 'log-files',
      title: 'Log Files',
      content: `Our website follows standard procedures of using log files. These files log visitors when they visit websites. All hosting companies do this as part of hosting services' analytics. Information collected includes IP addresses, browser type, ISP, date/time stamp, referring/exit pages, and click data.

      This information is used to analyze trends, administer the site, track user movement, and gather demographic information. Log files are not linked to personally identifiable information and are used for analytical purposes only.`
    },
    {
      id: 'cookies-beacons',
      title: 'Cookies and Web Beacons',
      content: `We use cookies to store information about visitors' preferences and optimize user experience. Cookies are small files stored on your device that help us remember your settings and provide personalized content.

      Web beacons may be used in conjunction with cookies to track user behavior and measure the effectiveness of our content. You can choose to disable cookies through browser settings, though this may affect website functionality and your user experience.`
    },
    {
      id: 'privacy-policies-main',
      title: 'Privacy Policies',
      content: `Our Privacy Policy governs your privacy when you visit our website and tells you how we collect, safeguard, and disclose information. We are transparent about our data practices and committed to protecting your personal information.

      We collect information you provide voluntarily and automatically through your use of our services. This includes personal details, usage data, and technical information. We use this data to provide, maintain, and improve our services while respecting your privacy rights.`
    },
    {
      id: 'third-party-privacy',
      title: 'Third-Party Privacy Policies',
      content: `Our Privacy Policy does not apply to other advertisers or websites. We advise you to consult the respective Privacy Policies of third-party ad servers for more detailed information about their practices and opt-out instructions.

      Third-party services may have their own privacy policies and terms. We encourage you to review these policies before engaging with external services linked from our website. We are not responsible for third-party privacy practices.`
    },
    {
      id: 'children-info',
      title: 'Children\'s Information',
      content: `We prioritize the protection of children online. We do not knowingly collect personal identifiable information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately.

      If we discover that a child under 13 has provided us with personal information, we will promptly delete such information from our servers. We encourage parents to monitor their children's online activities and guide them about providing personal information online.`
    },
    {
      id: 'online-privacy',
      title: 'Online Privacy Policy',
      content: `This Privacy Policy applies only to our online activities and is valid for visitors to our website regarding information shared and/or collected. This policy does not apply to information collected offline or via channels other than this website.

      We regularly review and update our privacy practices to ensure continued protection of your personal information. Any changes to this policy will be posted on this page with an updated revision date.`
    },
    {
      id: 'consent',
      title: 'Consent',
      content: `By using our website, you hereby consent to our Privacy Policy and agree to its Terms and Conditions. Your continued use of our website following any changes to this policy will be regarded as acceptance of our practices around privacy and personal information.

      You have the right to withdraw your consent at any time. If you disagree with any part of these terms, please discontinue use of our website and services. Contact us if you have any questions about your consent or our privacy practices.`
    }
  ];

  const toggleSection = (sectionId) => {
    setActiveSection(activeSection === sectionId ? null : sectionId);
  };

  const togglePrivacySection = (sectionId) => {
    setActivePrivacySection(activePrivacySection === sectionId ? null : sectionId);
  };

  return (
    <div className={styles.container}>
      <div id="stars" />
      <div id="stars2" />
      <div id="stars3" />
      {/* <div className={styles.backgroundEffect}></div> */}
      <div className={styles.content}>
        <header className={styles.header}>
          <h1 className={styles.title}>Terms and Conditions</h1>
          <p className={styles.subtitle}>
            These terms and conditions outline the rules and regulations for the use of the Techfest, IIT Bombay Website, located at https://techfest.org/
          </p>
        </header>

        <div className={styles.termsGrid}>
          {termsData.map((term) => (
            <div
              key={term.id}
              className={`${styles.termBox} ${
                hoveredSection === term.id ? styles.termBoxHover : ''
              } ${activeSection === term.id ? styles.termBoxActive : ''}`}
              onClick={() => toggleSection(term.id)}
              onMouseEnter={() => setHoveredSection(term.id)}
              onMouseLeave={() => setHoveredSection(null)}
            >
              <div
                className={`${styles.glowEffect} ${
                  hoveredSection === term.id ? styles.glowEffectVisible : ''
                }`}
              ></div>
              
              <h3 className={styles.termTitle}>{term.title}</h3>
              
              <div
                className={`${styles.termContent} ${
                  activeSection === term.id ? styles.termContentVisible : ''
                }`}
              >
                {term.content.split('\n\n').map((paragraph, index) => (
                  <p key={index} style={{ marginBottom: '1rem' }}>
                    {paragraph.trim()}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Privacy Policy Section */}
        <header className={styles.header}>
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.subtitle}>
            This Privacy Policy describes how we collect, use, and protect your information when you visit our website and the choices you have associated with that data.
          </p>
        </header>

        <div className={styles.termsGrid}>
          {privacyData.map((privacy) => (
            <div
              key={privacy.id}
              className={`${styles.termBox} ${
                hoveredPrivacySection === privacy.id ? styles.termBoxHover : ''
              } ${activePrivacySection === privacy.id ? styles.termBoxActive : ''}`}
              onClick={() => togglePrivacySection(privacy.id)}
              onMouseEnter={() => setHoveredPrivacySection(privacy.id)}
              onMouseLeave={() => setHoveredPrivacySection(null)}
            >
              <div
                className={`${styles.glowEffect} ${
                  hoveredPrivacySection === privacy.id ? styles.glowEffectVisible : ''
                }`}
              ></div>
              
              <h3 className={styles.termTitle}>{privacy.title}</h3>
              
              <div
                className={`${styles.termContent} ${
                  activePrivacySection === privacy.id ? styles.termContentVisible : ''
                }`}
              >
                {privacy.content.split('\n\n').map((paragraph, index) => (
                  <p key={index} style={{ marginBottom: '1rem' }}>
                    {paragraph.trim()}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;