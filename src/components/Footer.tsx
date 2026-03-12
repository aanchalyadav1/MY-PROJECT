/**
 * Footer Component
 * 
 * Professional footer with Team VisionCoders branding
 */

export function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-branding">
          <h3>AuraFit</h3>
          <p className="footer-tagline">AI Wellness Platform</p>
        </div>
        
        <div className="footer-divider"></div>
        
        <div className="footer-credits">
          <p className="built-by">
            <span className="credit-icon">✨</span>
            Built with AI by <strong>Team VisionCoders</strong>
          </p>
          <p className="footer-tech">
            Powered by <a href="https://docs.runanywhere.ai" target="_blank" rel="noopener noreferrer">RunAnywhere SDK</a>
          </p>
        </div>
        
        <div className="footer-links">
          <a href="https://docs.runanywhere.ai/web/introduction" target="_blank" rel="noopener noreferrer">
            Documentation
          </a>
          <span className="footer-dot">•</span>
          <a href="#" onClick={(e) => { e.preventDefault(); alert('Privacy: All AI runs on your device. No data is sent to servers.'); }}>
            Privacy
          </a>
          <span className="footer-dot">•</span>
          <span className="footer-version">v1.0.0</span>
        </div>
      </div>
    </footer>
  );
}
