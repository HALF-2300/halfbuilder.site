(() => {
  const header = document.getElementById("hb-header");
  const footer = document.getElementById("hb-footer");
  if (!header || !footer) return;

  const navLinks = `
    <a href="/">Home</a>
    <a href="/features.html">Features</a>
    <a href="/pricing.html">Pricing</a>
    <a href="/docs.html">Docs</a>
    <a href="/contact.html">Contact</a>
    <a href="/about-halfbuilder.html">About</a>
  `;

  header.innerHTML = `
    <div class="hb-topbar">
      <nav class="hb-nav">
        <a class="hb-brand" href="/" aria-label="HalfBuilder Home">
          <span class="mark"></span>
          <span class="name">Halfbuilder</span>
        </a>

        <div class="hb-links">${navLinks}</div>

        <div class="hb-actions">
          <a class="btn ghost" href="/auth/login.html">Sign in</a>
          <a class="btn primary" href="/auth/signup.html">Boot the Agent</a>
        </div>
      </nav>
    </div>
  `;

  footer.innerHTML = `
    <div class="hb-foot">
      <div class="wrap">
        <div>
          <div style="font-family:'Bebas Neue',sans-serif;letter-spacing:.08em;font-size:18px;color:rgba(200,240,224,.9)">Halfbuilder</div>
          <div class="note">Command your build universe.</div>
        </div>
        <div>
          <div class="note">
            <a href="mailto:abesannat@gmail.com">abesannat@gmail.com</a>
            &nbsp;·&nbsp;
            <a href="tel:+19093022440">909-302-2440</a>
            &nbsp;·&nbsp;
            <a href="/about-halfbuilder.html">About</a>
          </div>
          <div class="note" style="margin-top:8px">
            <a href="/legal/terms.html">Terms</a>
            &nbsp;·&nbsp;
            <a href="/legal/privacy.html">Privacy</a>
          </div>
        </div>
      </div>
    </div>
  `;
})();
