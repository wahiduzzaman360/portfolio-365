import React from 'react';

const CTA = () => {
  return (
    <div className="container cta" id="cta">
      <h1>Ready to Work Together?</h1>
      <p>Let's create something amazing. Get in touch and let's discuss your project.</p>
      <div className="cta-buttons">
        <a href="#contact" className="btn btn-primary">
          Send a Message
        </a>
        <a href="mailto:your-email@example.com" className="btn btn-outline-primary">
          Email Me
        </a>
      </div>
    </div>
  );
};

export default CTA;
