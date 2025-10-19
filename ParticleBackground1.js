window.addEventListener('load', () => {
  if (window.tsParticles) {
    tsParticles.load("particles-js", {
      fpsLimit: 60,
      background: { color: "" },
      particles: {
        number: { value: 160, density: { enable: true, value_area: 900 } },
        color: { value: ["#00f5ff", "#00ff8a", "#ffd86b"] },
        shape: { type: "circle" },
        opacity: { value: 0.1 },
        size: { value: { min: 1, max: 3 }, random: true },
        move: {
          enable: true,
          speed: 1.2, // faster movement
          random: false, // keeps network consistency
          straight: false,
          outModes: "out",
          direction: "none"
        },
        links: {
          enable: true,
          distance: 130,
          color: "#00f5ff",
          opacity: 0.08,
          width: 1,
          triangles: { enable: false } // disables wave grouping
        }
      },
      interactivity: {
        detectsOn: "canvas",
        events: {
          onHover: { enable: true, mode: "repulse" },
          onClick: { enable: false },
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
