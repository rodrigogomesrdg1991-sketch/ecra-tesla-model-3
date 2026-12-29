(() => {
  const root = document.documentElement;
  const speedEl = document.getElementById('t-speed');
  const sliderEl = document.getElementById('t-speed-slider');
  const clockEl = document.getElementById('t-clock');
  const egoCar = document.getElementById('t-ego-car');
  const stage = document.getElementById('t-stage');
  const apBadge = document.getElementById('t-autopilot-status');
  const shell = document.getElementById('tesla-shell');
  const genBtn = document.getElementById('t-gen-toggle');

  // Alternar modo Highland / Pré-Highland
  shell.setAttribute('data-gen', 'highland');
  genBtn.addEventListener('click', () => {
    const isPre = shell.getAttribute('data-gen') === 'pre-highland';
    shell.setAttribute('data-gen', isPre ? 'highland' : 'pre-highland');
    genBtn.textContent = isPre ? 'HIGHLAND' : 'PRÉ-HIGHLAND';
  });

  // Atualiza animação das faixas conforme velocidade e marcha
  function updateRoadAnimation(speed) {
    if (speed > 0 && (currentGear === 'D' || currentGear === 'R')) {
      const duration = Math.max(0.18, 2.2 - speed * 0.015);
      stage.style.setProperty('--road-duration', `${duration.toFixed(2)}s`);
      stage.classList.add('moving');
      stage.classList.toggle('reverse', currentGear === 'R');
    } else {
      stage.classList.remove('moving', 'reverse');
    }
  }

  // Seletor de marcha (P, R, N, D) atualizado
  document.querySelectorAll('.t-gear').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.t-gear').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentGear = btn.dataset.gear;
      updateRoadAnimation(Number(sliderEl.value));
    });
  });

  // Simulador de velocidade atualizado
  sliderEl.addEventListener('input', (e) => {
    const speed = Number(e.target.value);
    speedEl.textContent = speed;
    if (speed > 0 && currentGear === 'P') {
      currentGear = 'D';
      document.querySelectorAll('.t-gear').forEach((b) => b.classList.remove('active'));
      document.querySelector('[data-gear="D"]').classList.add('active');
    }
    updateRoadAnimation(speed);
  });

  // Hook pronto para futura integração com Three.js (.glb / .gltf)
  window.initTeslaThreeScene = function initTeslaThreeScene(modelUrl) {
    const canvas = document.getElementById('t-three-canvas');
    if (!canvas) return;
    console.info('[Tesla HUD] Canvas Three.js pronto. Modelo alvo:', modelUrl);
    // Quando importar Three.js + GLTFLoader, instancie WebGLRenderer({ canvas, alpha: true }) aqui.
  };
let currentGear = 'P';
  let climateTemp = 21.5;
  let volume = 60;
  let isPlaying = true;

  // Relógio em tempo real
  function updateClock() {
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }
  updateClock();
  setInterval(updateClock, 15000);

  // Alternar tema Dark / Light
  document.getElementById('t-theme-toggle').addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
  });

  // Seletor de marcha (P, R, N, D)
  document.querySelectorAll('.t-gear').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.t-gear').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Simulador de velocidade
  sliderEl.addEventListener('input', (e) => {
    const speed = Number(e.target.value);
    speedEl.textContent = speed;
    if (speed > 0) {
      document.querySelectorAll('.t-gear').forEach((b) => b.classList.remove('active'));
      document.querySelector('[data-gear="D"]').classList.add('active');
    }
  });

  // Faróis
  document.getElementById('btn-toggle-lights').addEventListener('click', (e) => {
    const on = egoCar.classList.toggle('lights-on');
    e.currentTarget.classList.toggle('active', on);
    const pill = document.getElementById('t-lights-indicator');
    pill.textContent = on ? 'Faróis ON' : 'Luzes Auto';
    pill.classList.toggle('on', on);
  });

  // Portas
  document.getElementById('btn-toggle-doors').addEventListener('click', (e) => {
    const open = egoCar.classList.toggle('doors-open');
    e.currentTarget.classList.toggle('active', open);
    const pill = document.getElementById('t-doors-indicator');
    pill.textContent = open ? 'Porta Aberta' : 'Portas Fechadas';
    pill.classList.toggle('warn', open);
  });

  // Autopilot
  document.getElementById('btn-toggle-ap').addEventListener('click', (e) => {
    const on = stage.classList.toggle('ap-on');
    e.currentTarget.classList.toggle('active', on);
    apBadge.textContent = on ? 'AP ON' : 'AP OFF';
    apBadge.classList.toggle('active', on);
  });

  // Clima
  const tempEl = document.getElementById('t-climate-temp');
  document.getElementById('btn-temp-down').addEventListener('click', () => {
    climateTemp = Math.max(16, climateTemp - 0.5);
    tempEl.textContent = `${climateTemp.toFixed(1)}°`;
  });
  document.getElementById('btn-temp-up').addEventListener('click', () => {
    climateTemp = Math.min(28, climateTemp + 0.5);
    tempEl.textContent = `${climateTemp.toFixed(1)}°`;
  });

  // Volume
  const volEl = document.getElementById('t-vol-label');
  document.getElementById('btn-vol-down').addEventListener('click', () => {
    volume = Math.max(0, volume - 5);
    volEl.textContent = `🔊 ${volume}%`;
  });
  document.getElementById('btn-vol-up').addEventListener('click', () => {
    volume = Math.min(100, volume + 5);
    volEl.textContent = `🔊 ${volume}%`;
  });

  // Play / Pause
  document.getElementById('btn-play-pause').addEventListener('click', (e) => {
    isPlaying = !isPlaying;
    e.currentTarget.textContent = isPlaying ? '⏸' : '▶';
  });
})();
