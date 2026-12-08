export default function VisionMission() {
  return (
    <section className="section vision-mission" id="vision-mission">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Our Purpose</div>
          <h2 className="section-title">Vision &amp; <span className="gradient-text">Mission</span></h2>
          <p className="section-sub">What drives every class, every mentor and every result at ACS Academy</p>
        </div>

        <div className="vm-grid">
          <div className="vm-card glass-card">
            <div className="vm-icon"><i className="fas fa-eye"></i></div>
            <h3>Our Vision</h3>
            <p>
              To be India&apos;s most trusted mentor for competitive and entrance examinations — where every
              aspirant, regardless of background, gets the guidance, discipline and confidence to secure a
              rewarding career in government service or a seat in a leading institute.
            </p>
          </div>

          <div className="vm-card glass-card vm-mission">
            <div className="vm-icon"><i className="fas fa-bullseye"></i></div>
            <h3>Our Mission</h3>
            <ul>
              <li><i className="fas fa-check-circle"></i> Deliver concept-first teaching by experienced faculty for Banking, SSC, Railway, Insurance, Defence and Entrance exams.</li>
              <li><i className="fas fa-check-circle"></i> Keep batches small so every student gets personal attention and regular doubt-solving.</li>
              <li><i className="fas fa-check-circle"></i> Provide updated study material, mock tests and performance analysis aligned to the latest exam patterns.</li>
              <li><i className="fas fa-check-circle"></i> Mentor students beyond the syllabus — time management, interview preparation and the right mindset.</li>
              <li><i className="fas fa-check-circle"></i> Make quality coaching accessible through flexible offline, online and recorded learning.</li>
            </ul>
          </div>
        </div>
      </div>
      <style>{`
        .vm-grid { display: grid; grid-template-columns: 1fr 1.3fr; gap: 28px; align-items: stretch; }
        .vm-card { padding: 40px 36px; border-radius: 24px; background: #fff; border: 1px solid var(--border, #e5e7eb); box-shadow: var(--shadow-md, 0 10px 30px rgba(11,61,145,0.08)); }
        .vm-card:first-child { background: linear-gradient(135deg, #0B3D91, #1557c0); color: #fff; border-color: transparent; }
        .vm-card:first-child h3, .vm-card:first-child p { color: #fff; }
        .vm-icon { width: 56px; height: 56px; border-radius: 16px; display: grid; place-items: center; font-size: 1.4rem; margin-bottom: 20px; background: rgba(255,255,255,0.15); color: #fff; }
        .vm-mission .vm-icon { background: linear-gradient(135deg, #16a34a, #22c55e); }
        .vm-card h3 { font-size: 1.5rem; margin-bottom: 14px; }
        .vm-card p { line-height: 1.8; opacity: 0.95; }
        .vm-card ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 14px; }
        .vm-card li { display: flex; gap: 12px; line-height: 1.6; color: var(--gray-700, #374151); }
        .vm-card li i { color: #16a34a; margin-top: 5px; flex-shrink: 0; }
        @media (max-width: 900px) { .vm-grid { grid-template-columns: 1fr; } .vm-card { padding: 30px 24px; } }
      `}</style>
    </section>
  )
}
