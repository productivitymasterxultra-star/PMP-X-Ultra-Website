window.addEventListener('load', () => {
  if (window.tsParticles) {
    tsParticles.load("particles-js", {
      fpsLimit: 60,
      background: { color: "" },
      particles: {
        number: { value: 160, density: { enable: true, value_area: 900 } },
        color: { value: ["#00f5ff", "#00ff8a", "#ffd86b"] },
        shape: { type: "circle" },
        opacity: {
          value: { min: 0.06, max: 0.15 },
          random: true,
          animation: {
            enable: true,
            speed: 0.8,
            minimumValue: 0.04,
            sync: false
          }
        },
        size: {
          value: { min: 1, max: 5 },     // slightly larger range
          random: true,
          animation: {
            enable: true,
            speed: 3,                    // faster pulsing
            minimumValue: 0.8,           // visible minimum
            sync: false
          }
        },
        move: {
          enable: true,
          speed: 1.2,
          random: false,
          straight: false,
          outModes: "out",
          direction: "none"
        },
        links: {
          enable: true,
          distance: 130,
          color: "#00f5ff",
          opacity: 0.08,
          width: 1
        }
      },
      interactivity: {
        detectsOn: "canvas",
        events: {
          onHover: { enable: true, mode: "repulse" },
          resize: true
        },
        modes: {
          repulse: { distance: 120, duration: 0.3 }
        }
      },
      detectRetina: true
    });
  }
});
