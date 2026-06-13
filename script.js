/**
 * =====================================================
 * BRIDGE HEALTH MONITORING SYSTEM — SCRIPT
 * Core Logic: Input → Magnitude → Status Classification
 * =====================================================
 */

// ===== STATE =====
// Keeps track of all submitted readings (last 5 shown in table)
let readings = [];
let readingCount = 0;

// ===== CHART SETUP =====
// Chart.js line chart to plot X, Y, Z values over time
const ctx = document.getElementById('vibrationChart').getContext('2d');

const vibrationChart = new Chart(ctx, {
  type: 'line',

  data: {
    labels: [], // Time labels (HH:MM:SS)
    datasets: [
      {
        label: 'X Axis',
        data: [],
        borderColor: '#00e5ff',
        backgroundColor: 'rgba(0, 229, 255, 0.08)',
        pointBackgroundColor: '#00e5ff',
        pointRadius: 5,
        pointHoverRadius: 7,
        borderWidth: 2,
        tension: 0.4,         // Smooth curve
        fill: false,
      },
      {
        label: 'Y Axis',
        data: [],
        borderColor: '#69f0ae',
        backgroundColor: 'rgba(105, 240, 174, 0.08)',
        pointBackgroundColor: '#69f0ae',
        pointRadius: 5,
        pointHoverRadius: 7,
        borderWidth: 2,
        tension: 0.4,
        fill: false,
      },
      {
        label: 'Z Axis',
        data: [],
        borderColor: '#ea80fc',
        backgroundColor: 'rgba(234, 128, 252, 0.08)',
        pointBackgroundColor: '#ea80fc',
        pointRadius: 5,
        pointHoverRadius: 7,
        borderWidth: 2,
        tension: 0.4,
        fill: false,
      },
    ],
  },

  options: {
    responsive: true,
    maintainAspectRatio: false,

    // Smooth animation on data update
    animation: { duration: 500, easing: 'easeInOutQuart' },

    scales: {
      x: {
        ticks: {
          color: 'rgba(126, 200, 227, 0.7)',
          font: { family: 'Rajdhani', size: 11 },
          maxTicksLimit: 8,
        },
        grid: { color: 'rgba(0, 229, 255, 0.06)' },
      },
      y: {
        ticks: {
          color: 'rgba(126, 200, 227, 0.7)',
          font: { family: 'Rajdhani', size: 11 },
        },
        grid: { color: 'rgba(0, 229, 255, 0.06)' },
        title: {
          display: true,
          text: 'Acceleration (m/s²)',
          color: 'rgba(126, 200, 227, 0.5)',
          font: { family: 'Orbitron', size: 9 },
        },
      },
    },

    plugins: {
      legend: {
        labels: {
          color: 'rgba(224, 247, 255, 0.8)',
          font: { family: 'Orbitron', size: 10 },
          boxWidth: 12,
          padding: 16,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(3, 10, 20, 0.9)',
        borderColor: 'rgba(0, 229, 255, 0.3)',
        borderWidth: 1,
        titleColor: '#00e5ff',
        bodyColor: '#e0f7ff',
        titleFont: { family: 'Orbitron', size: 11 },
        bodyFont: { family: 'Rajdhani', size: 12 },
        padding: 12,
        callbacks: {
          label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y.toFixed(2)} m/s²`
        }
      },
    },
  },
});

// ===== SLIDER ↔ NUMBER INPUT SYNC =====
/**
 * Links each slider to its corresponding number input.
 * When slider moves → update number input.
 * When number input changes → update slider.
 * Both update the live display preview.
 */
function syncInputs(sliderId, inputId, liveId) {
  const slider = document.getElementById(sliderId);
  const input  = document.getElementById(inputId);
  const live   = document.getElementById(liveId);

  // Slider → Number
  slider.addEventListener('input', () => {
    input.value = slider.value;
    live.textContent = parseFloat(slider.value).toFixed(1);
  });

  // Number → Slider
  input.addEventListener('input', () => {
    // Clamp value to slider range
    let val = parseFloat(input.value) || 0;
    val = Math.max(slider.min, Math.min(slider.max, val));
    slider.value = val;
    live.textContent = val.toFixed(1);
  });
}

// Initialize sync for all 3 axes
syncInputs('xSlider', 'xInput', 'liveX');
syncInputs('ySlider', 'yInput', 'liveY');
syncInputs('zSlider', 'zInput', 'liveZ');


// ===== CORE ANALYSIS FUNCTION =====
/**
 * Called when "Analyze Data" button is clicked.
 * Steps:
 *  1. Read X, Y, Z values from inputs
 *  2. Calculate vector magnitude: √(x² + y² + z²)
 *  3. Classify status based on magnitude thresholds
 *  4. Update UI (status card, magnitude bar, axis bars)
 *  5. Add data point to Chart.js
 *  6. Add row to data log table
 */
function analyzeData() {
  // --- Step 1: Read values ---
  const x = parseFloat(document.getElementById('xInput').value) || 0;
  const y = parseFloat(document.getElementById('yInput').value) || 0;
  const z = parseFloat(document.getElementById('zInput').value) || 0;

  // --- Step 2: Calculate magnitude ---
  // This is the 3D vector length, representing total vibration intensity
  const magnitude = Math.sqrt(x * x + y * y + z * z);

  // --- Step 3: Classify status ---
  let statusIcon, statusText, statusSub, statusClass, badgeClass;

  if (magnitude < 10) {
    // Safe range — structure is stable
    statusIcon  = '✅';
    statusText  = 'Normal Condition';
    statusSub   = `Magnitude ${magnitude.toFixed(2)} is within safe limits`;
    statusClass = 'state-normal';
    badgeClass  = 'badge-normal';
  } else if (magnitude <= 20) {
    // Moderate range — worth monitoring
    statusIcon  = '⚠️';
    statusText  = 'Moderate Vibration';
    statusSub   = `Magnitude ${magnitude.toFixed(2)} detected — monitor closely`;
    statusClass = 'state-moderate';
    badgeClass  = 'badge-moderate';
  } else {
    // High risk — structural concern
    statusIcon  = '🚨';
    statusText  = 'High Risk / Structural Alert';
    statusSub   = `Magnitude ${magnitude.toFixed(2)} exceeds safe threshold!`;
    statusClass = 'state-risk';
    badgeClass  = 'badge-risk';
  }

  // --- Step 4: Update Result Card UI ---
  const resultCard = document.getElementById('resultCard');

  // Remove previous state classes and add new one
  resultCard.classList.remove('state-normal', 'state-moderate', 'state-risk');
  resultCard.classList.add(statusClass);

  // Animate status icon bounce
  const iconEl = document.getElementById('statusIcon');
  iconEl.style.transform = 'scale(0.5)';
  setTimeout(() => { iconEl.style.transform = 'scale(1)'; iconEl.textContent = statusIcon; }, 100);

  document.getElementById('statusText').textContent = statusText;
  document.getElementById('statusSub').textContent  = statusSub;

  // Update magnitude display
  document.getElementById('magValue').textContent = magnitude.toFixed(2);

  // Magnitude bar: scale 0–30+ mapped to 0–100%
  const barPct = Math.min((magnitude / 30) * 100, 100);
  document.getElementById('magBar').style.width = barPct + '%';

  // Display decomposed values in result card
  document.getElementById('dispX').textContent = x.toFixed(1);
  document.getElementById('dispY').textContent = y.toFixed(1);
  document.getElementById('dispZ').textContent = z.toFixed(1);

  // Axis mini-bars (scale to max 30)
  document.getElementById('xBar').style.width = Math.min(Math.abs(x) / 30 * 100, 100) + '%';
  document.getElementById('yBar').style.width = Math.min(Math.abs(y) / 30 * 100, 100) + '%';
  document.getElementById('zBar').style.width = Math.min(Math.abs(z) / 30 * 100, 100) + '%';

  // Flash animation to draw attention
  resultCard.classList.remove('flash-anim');
  void resultCard.offsetWidth; // force reflow to restart animation
  resultCard.classList.add('flash-anim');

  // --- Step 5: Update Chart ---
  const timeLabel = getCurrentTime();

  // Keep last 10 points on chart (avoids clutter)
  if (vibrationChart.data.labels.length >= 10) {
    vibrationChart.data.labels.shift();
    vibrationChart.data.datasets[0].data.shift();
    vibrationChart.data.datasets[1].data.shift();
    vibrationChart.data.datasets[2].data.shift();
  }

  vibrationChart.data.labels.push(timeLabel);
  vibrationChart.data.datasets[0].data.push(x);
  vibrationChart.data.datasets[1].data.push(y);
  vibrationChart.data.datasets[2].data.push(z);
  vibrationChart.update();

  // --- Step 6: Add to data log ---
  readingCount++;
  document.getElementById('readingsCount').textContent = `${vibrationChart.data.labels.length} readings`;
  document.getElementById('footerReadings').textContent = `Total Readings: ${readingCount}`;

  // Save reading to array
  readings.unshift({ // unshift = add to front
    num: readingCount,
    time: timeLabel,
    x: x.toFixed(2),
    y: y.toFixed(2),
    z: z.toFixed(2),
    magnitude: magnitude.toFixed(2),
    statusText,
    badgeClass,
  });

  // Only display last 5
  if (readings.length > 5) readings.pop();

  updateTable();
}


// ===== TABLE RENDERER =====
/**
 * Clears and re-renders the data log table
 * with the last 5 readings stored in `readings[]`.
 */
function updateTable() {
  const tbody = document.getElementById('tableBody');
  tbody.innerHTML = '';

  if (readings.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="7">No data yet. Submit a reading to begin.</td></tr>`;
    return;
  }

  readings.forEach((r) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${r.num}</td>
      <td>${r.time}</td>
      <td style="color:#00e5ff; font-family:'Orbitron',monospace">${r.x}</td>
      <td style="color:#69f0ae; font-family:'Orbitron',monospace">${r.y}</td>
      <td style="color:#ea80fc; font-family:'Orbitron',monospace">${r.z}</td>
      <td style="font-family:'Orbitron',monospace; font-weight:700">${r.magnitude}</td>
      <td><span class="badge ${r.badgeClass}">${r.statusText}</span></td>
    `;
    tbody.appendChild(row);
  });
}


// ===== RESET FUNCTION =====
/**
 * Resets all inputs, clears the chart and log.
 * Keeps the system "Online" status active.
 */
function resetAll() {
  // Reset sliders and number inputs to 0
  ['x', 'y', 'z'].forEach(axis => {
    document.getElementById(`${axis}Slider`).value = 0;
    document.getElementById(`${axis}Input`).value  = 0;
    document.getElementById(`live${axis.toUpperCase()}`).textContent = '0.0';
  });

  // Reset result card
  const resultCard = document.getElementById('resultCard');
  resultCard.classList.remove('state-normal', 'state-moderate', 'state-risk');

  document.getElementById('statusIcon').textContent = '—';
  document.getElementById('statusText').textContent = 'Awaiting Input';
  document.getElementById('statusSub').textContent  = 'Submit sensor data to analyze';

  document.getElementById('magValue').textContent = '0.00';
  document.getElementById('magBar').style.width   = '0%';

  document.getElementById('dispX').textContent = '0.0';
  document.getElementById('dispY').textContent = '0.0';
  document.getElementById('dispZ').textContent = '0.0';

  document.getElementById('xBar').style.width = '0%';
  document.getElementById('yBar').style.width = '0%';
  document.getElementById('zBar').style.width = '0%';

  // Clear chart data
  vibrationChart.data.labels = [];
  vibrationChart.data.datasets.forEach(ds => ds.data = []);
  vibrationChart.update();

  // Clear table and readings
  readings = [];
  readingCount = 0;
  document.getElementById('readingsCount').textContent = '0 readings';
  document.getElementById('footerReadings').textContent = 'Total Readings: 0';
  updateTable();
}


// ===== CLOCK =====
/**
 * Updates the header time display every second.
 * Returns current time string HH:MM:SS for labeling.
 */
function getCurrentTime() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

function updateClock() {
  document.getElementById('timeDisplay').textContent = getCurrentTime();
}

// Start clock immediately and update every second
updateClock();
setInterval(updateClock, 1000);


// ===== KEYBOARD SHORTCUT =====
// Press Enter to analyze data quickly during demo
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') analyzeData();
});


// ===== INITIAL TABLE STATE =====
updateTable();
