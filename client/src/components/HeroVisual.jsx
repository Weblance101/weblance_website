
export default function HeroVisual() {
  return (
    <div className="hero-scene">

      <div className="scene-glow" />
      <div className="scene-ring ring-a" />
      <div className="scene-ring ring-b" />

      {/* 3D laptop */}
      <div className="laptop-float">
        <div className="laptop">
          <div className="laptop-screen">
            <div className="screen-camera" />

            <div className="mini-browser">
              <div className="browser-bar">
                <div className="browser-dots">
                  <i /><i /><i />
                </div>
                <span>weblance.com</span>
              </div>

              <div className="mini-site">
                <div className="mini-nav">
                  <b>WEBLANCE<span>.</span></b>
                  <small>MENU ☰</small>
                </div>

                <div className="mini-content">
                  <small>THINK DIGITAL. BUILD SMART.</small>
                  <h3>Grow your<br /><em>digital world.</em></h3>
                  <p>Websites · Design · Growth</p>
                  <div className="mini-button">START A PROJECT ↗</div>
                </div>

                <div className="mini-orb" />
              </div>
            </div>
          </div>

          <div className="laptop-base">
            <div className="laptop-trackpad" />
          </div>
        </div>
      </div>

      {/* Floating design cards */}
      <div className="float-card float-design">
        <span>✳</span>
        <div>
          <b>Creative Design</b>
          <small>Visual experience</small>
        </div>
      </div>

      <div className="float-card float-code">
        <span>{'</>'}</span>
        <div>
          <b>Development</b>
          <small>Clean & modern</small>
        </div>
      </div>

      <div className="float-card float-growth">
        <span>↗</span>
        <div>
          <b>Digital Growth</b>
          <small>Build beyond limits</small>
        </div>
      </div>

      {/* Floating 3D objects */}
      <div className="glass-orb orb-purple" />
      <div className="glass-orb orb-yellow" />
      <div className="glass-cube">
        <div className="cube-face cube-front">W</div>
        <div className="cube-face cube-back" />
        <div className="cube-face cube-right" />
        <div className="cube-face cube-left" />
        <div className="cube-face cube-top" />
        <div className="cube-face cube-bottom" />
      </div>

      <span className="scene-star star-one">✦</span>
      <span className="scene-star star-two">✧</span>
      <span className="scene-star star-three">✦</span>

    </div>
  );
}
