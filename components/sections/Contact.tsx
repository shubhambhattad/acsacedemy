export default function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Get In Touch</div>
          <h2 className="section-title split-text">Visit <span className="gradient-text">Our Centre</span></h2>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="branch-card glass-card single-branch">
              <div className="branch-icon green"><i className="fas fa-map-marker-alt"></i></div>
              <div className="branch-details">
                <h3>ACS Academy – Deccan Gymkhana</h3>
                <p>1st Floor, Sterling Plaza, 1262 B, Jangali Maharaj Road, Opp. Sai Petrol Pump, Deccan Gymkhana, Pune, Maharashtra 411004</p>
                <a href="https://www.google.com/maps/search/?api=1&query=Sterling+Plaza,+Jangali+Maharaj+Road,+Deccan+Gymkhana,+Pune+411004" target="_blank" rel="noopener noreferrer" className="branch-map-link">
                  <i className="fas fa-directions"></i> Get Directions on Google Maps
                </a>
              </div>
            </div>
            <div className="branch-info-row glass-card">
              <div className="bi-item"><i className="fas fa-clock"></i><div><strong>Mon – Sat</strong><span>7:30 AM – 10:30 PM</span></div></div>
              <div className="bi-item"><i className="fas fa-calendar-alt"></i><div><strong>Sunday</strong><span>9:00 AM – 2:00 PM</span></div></div>
              <div className="bi-item"><i className="fas fa-bus"></i><div><strong>Nearest Landmark</strong><span>Opp. Sai Petrol Pump, J.M. Road</span></div></div>
              <div className="bi-item"><i className="fas fa-parking"></i><div><strong>Parking</strong><span>Available on premises</span></div></div>
            </div>
            <div className="contact-details-card glass-card">
              <div className="cd-item"><i className="fas fa-phone"></i><div><strong>Call / WhatsApp</strong><span><a href="tel:+918149895185">+91 81498 95185</a> / <a href="tel:+918788775007">+91 87887 75007</a></span></div></div>
              <div className="cd-item"><i className="fas fa-envelope"></i><div><strong>Email Us</strong><span><a href="mailto:acs360katta@gmail.com">acs360katta@gmail.com</a><br /><a href="mailto:tanmay7380@gmail.com">tanmay7380@gmail.com</a></span></div></div>
              <div className="cd-item"><i className="fas fa-map-marker-alt"></i><div><strong>Address</strong><span>1st Floor, Sterling Plaza, 1262 B, Jangali Maharaj Road, Opp. Sai Petrol Pump, Deccan Gymkhana, Pune, Maharashtra 411004</span></div></div>
            </div>
            <div className="social-links-contact">
              <a href="#" className="social-btn yt" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
              <a href="#" className="social-btn ig" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" className="social-btn fb" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
              <a href="#" className="social-btn tw" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="https://wa.me/918149895185" className="social-btn wa" aria-label="WhatsApp"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>
          <div className="map-wrap glass-card">
            <iframe
              src="https://www.google.com/maps?q=Sterling+Plaza,+Jangali+Maharaj+Road,+Deccan+Gymkhana,+Pune+411004&output=embed"
              width="100%" height="100%" style={{border:'0'}} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" title="ACS Academy Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}
