import { Link } from 'react-router-dom'
import logo from '../images/mayadhar-logo1.png'
import { CONTACT_EMAIL, CONTACT_PHONE, PHONE_TEL, WHATSAPP_PHONE, WHATSAPP_URL, OFFICE_ADDRESS } from '../data/contactInfo'
const GOLD = '#D4AF37'
export default function Footer() {
  return (
    <footer style={{ marginTop: 40 }}>
      {/* Dream Property Banner - as per screenshot, Mayadhar Estate palette black→gold */}
      <div style={{ background: 'linear-gradient(130deg, #000000 0%, #2a1a05 40%, #D4AF37 100%)', borderTop: `3px solid ${GOLD}`, borderBottom: '1px solid rgba(0,0,0,.1)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 16px', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,.12)', border: '1px solid rgba(255,255,255,.25)', display: 'grid', placeItems: 'center', backdropFilter: 'blur(8px)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 22, color: '#fff', lineHeight: 1.1 }}>Looking for Your Dream Property?</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,.85)', marginTop: 2 }}>Experts online now · Response within 5 minutes</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a href={PHONE_TEL} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff', color: '#111', padding: '10px 18px', borderRadius: 10, fontWeight: 800, fontSize: 13, boxShadow: '0 4px 14px rgba(0,0,0,.2)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.7"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              Call Now
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,.12)', color: '#fff', border: '1px solid rgba(255,255,255,.35)', padding: '10px 16px', borderRadius: 10, fontWeight: 700, fontSize: 13, backdropFilter: 'blur(6px)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M19.05 4.91A9.816 9.816 0 0 0 12.04 2C6.58 2 2.15 6.45 2.15 11.93c0 1.75.46 3.46 1.33 4.97L2 22l5.26-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.02-5.14-2.87-7.01zm-7.01 15.23h-.01c-1.48 0-2.93-.4-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.36c0-4.54 3.68-8.24 8.21-8.24 2.19 0 4.25.85 5.79 2.4a8.215 8.215 0 0 1 2.41 5.83c0 4.55-3.68 8.24-8.21 8.24zm6.91-6.17c-.38-.19-2.24-1.11-2.59-1.23-.35-.13-.61-.19-.87.19s-1 1.23-1.22 1.49-.44.29-.82.1c-.38-.19-1.61-.59-3.06-1.89-1.13-1.01-1.89-2.26-2.11-2.64-.22-.38-.02-.59.17-.78.17-.17.38-.44.57-.66.19-.22.25-.38.38-.64.13-.25.06-.47-.03-.66-.09-.19-.87-2.1-1.19-2.88-.31-.74-.63-.64-.87-.66l-.74-.01c-.25 0-.66.1-1 .47-.35.38-1.32 1.29-1.32 3.14s1.35 3.64 1.54 3.89c.19.25 2.65 4.06 6.62 5.69.93.4 1.65.64 2.21.82.93.29 1.78.25 2.45.15.75-.11 2.24-.92 2.56-1.81.32-.89.32-1.65.22-1.81-.09-.16-.35-.25-.73-.44z" /></svg>
              WhatsApp
            </a>
            <a href="#contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,.12)', color: '#fff', border: '1px solid rgba(255,255,255,.35)', padding: '10px 16px', borderRadius: 10, fontWeight: 700, fontSize: 13 }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /></svg>
              Schedule Visit
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer - Mayadhar Estate black with gold, structure as per screenshot */}
      <div style={{ background: '#0A0A0A', color: 'rgba(255,255,255,.75)', borderTop: '1px solid #1a1a1a' }}>
        <div className="container" style={{ padding: '36px 16px 18px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: 24 }} className="footer-grid">
            {/* Logo col */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
               <img
  src={logo}
  alt="Mayadhar Estate"
  style={{
    width: 145,
    height: 'auto',
    display: 'block',
    objectFit: 'contain'
  }}
/>
              </div>
              <div style={{ height: 1, background: 'linear-gradient(90deg, rgba(212,175,55,.4), transparent)', margin: '14px 0' }} />
              <p style={{ fontSize: 13, lineHeight: 1.65, color: 'rgba(255,255,255,.65)' }}>
                Your Gateway to India’s Most Exclusive Real Estate.
              </p>
              <div style={{ display: 'grid', gap: 10, marginTop: 16 }}>
                <a href={PHONE_TEL} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'rgba(255,255,255,.85)' }}>
                  <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(212,175,55,.15)', border: '1px solid rgba(212,175,55,.3)', display: 'grid', placeItems: 'center', color: GOLD, flexShrink: 0 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.7"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                  </span>
                  Call: {CONTACT_PHONE}
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'rgba(255,255,255,.85)' }}>
                  <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(212,175,55,.15)', border: '1px solid rgba(212,175,55,.3)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.7"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5z" /></svg>
                  </span>
                  WhatsApp: {WHATSAPP_PHONE}
                </a>
                {/* <div style={{ display: 'flex', gap: 10, fontSize: 13, color: 'rgba(255,255,255,.65)' }}>
                  <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(212,175,55,.15)', border: '1px solid rgba(212,175,55,.3)', display: 'grid', placeItems: 'center', color: GOLD, flexShrink: 0, marginTop: 1 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.7"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                  </span>
                  <span style={{ lineHeight: 1.5 }}>{OFFICE_ADDRESS}<br /></span>
                </div> */}
              </div>
            </div>

            {/* QUICK LINKS */}
            <div>
              <h4 style={{ color: '#fff', fontWeight: 800, fontSize: 12, letterSpacing: 1, marginBottom: 14, borderBottom: `2px solid ${GOLD}`, display: 'inline-block', paddingBottom: 6 }}>QUICK LINKS</h4>
              <div style={{ display: 'grid', gap: 9, fontSize: 13 }}>
                <Link to="/" style={{ color: 'rgba(255,255,255,.7)' }}>Home</Link>
                <Link to="/about" style={{ color: 'rgba(255,255,255,.7)' }}>About Us</Link>
                <Link to="/blog" style={{ color: 'rgba(255,255,255,.7)' }}>Blog</Link>
                <Link to="/contact" style={{ color: 'rgba(255,255,255,.7)' }}>Contact</Link>
              </div>
            </div>

            {/* TOOLS & SERVICES */}
            <div>
              <h4 style={{ color: '#fff', fontWeight: 800, fontSize: 12, letterSpacing: 1, marginBottom: 14, borderBottom: `2px solid ${GOLD}`, display: 'inline-block', paddingBottom: 6 }}>TOOLS & SERVICES</h4>
              <div style={{ display: 'grid', gap: 9, fontSize: 13 }}>
                <a href="#" style={{ color: 'rgba(255,255,255,.7)' }}>Privacy Policy</a>
                <a href="#" style={{ color: 'rgba(255,255,255,.7)' }}>Terms & Conditions</a>
                <a href="#" style={{ color: 'rgba(255,255,255,.7)' }}>Disclaimer</a>              </div>
            </div>
            {/* ADDRESS */}
            <div>
              <h4 style={{ color: '#fff', fontWeight: 800, fontSize: 12, letterSpacing: 1, marginBottom: 14, borderBottom: `2px solid ${GOLD}`, display: 'inline-block', paddingBottom: 6 }}>ADDRESS</h4>
              <div style={{ display: 'grid', gap: 12, fontSize: 13 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, color: 'rgba(255,255,255,.7)', lineHeight: 1.6 }}>
                  <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(212,175,55,.15)', border: '1px solid rgba(212,175,55,.3)', display: 'grid', placeItems: 'center', flexShrink: 0, marginTop: 1 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.7">
                      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <span>{OFFICE_ADDRESS}</span>
                </div>
                {CONTACT_EMAIL && (
                  <a href={`mailto:${CONTACT_EMAIL}`} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,.7)', lineHeight: 1.6 }}>
                    <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(212,175,55,.15)', border: '1px solid rgba(212,175,55,.3)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.7"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                    </span>
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                )}
              </div>
            </div>

          </div>

          <div style={{ borderTop: '1px solid #1a1a1a', marginTop: 28, paddingTop: 14, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, fontSize: 12, color: 'rgba(255,255,255,.45)' }}>
            <span>© 2026 Mayadhar Estate — YOUR CHOOSEN ONE, All rights reserved. | RERA Registered | Developed by <a href="https://lybtechnology.com" target="_blank" rel="noopener noreferrer" style={{ color: GOLD }}>LYB Technology</a></span>
            <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>

  <a href="#" aria-label="Facebook" style={{ width: 28, height: 28, borderRadius: '50%', background: '#1a1a1a', display: 'grid', placeItems: 'center', color: GOLD, border: '1px solid rgba(212,175,55,.25)', textDecoration: 'none' }}>
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.3-1.6 1.7-1.6h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.3h2.9V22h3.3z"/></svg>
  </a>
  <a href="#" aria-label="Instagram" style={{ width: 28, height: 28, borderRadius: '50%', background: '#1a1a1a', display: 'grid', placeItems: 'center', color: GOLD, border: '1px solid rgba(212,175,55,.25)', textDecoration: 'none' }}>
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>
  </a>
  <a href="#" aria-label="YouTube" style={{ width: 28, height: 28, borderRadius: '50%', background: '#1a1a1a', display: 'grid', placeItems: 'center', color: GOLD, border: '1px solid rgba(212,175,55,.25)', textDecoration: 'none' }}>
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z"/></svg>
  </a>

</span>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:1100px){
          .footer-grid{ grid-template-columns: 1fr 1fr 1fr !important; }
        }
        @media(max-width:700px){
          .footer-grid{
            grid-template-columns: 1fr 1fr !important;
            gap: 20px 16px !important;
          }

          .footer-grid > div:first-child{
            grid-column: 1 / -1 !important;
          }
        }
      `}</style>
    </footer>
  )
}
