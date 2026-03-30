const patientDB = {
    "Arjun Sharma": {
        id: "#IND-9021", age: 62, city: "New Delhi", glucose: 148, bp: "142/90", hr: 74, spo2: 97,
        risks: [{n: "Diabetes", v: 76, c: "#ef233c"}, {n: "Hypertension", v: 62, c: "#ffb703"}],
        labs: [
            {t: "HbA1c", res: "7.4 %", ref: "< 5.7 %", st: "HIGH"},
            {t: "Total Cholesterol", res: "215 mg/dL", ref: "< 200", st: "HIGH"}
        ],
        meds: [
            {time: "08:00 AM", name: "Metformin 500mg", desc: "Post Breakfast"},
            {time: "09:00 PM", name: "Telmisartan 40mg", desc: "Post Dinner"}
        ],
        ai: "Glucose spike detected. AI recommends increasing daily steps and reviewing Telmisartan adherence."
    },
    "Priya Mehta": {
        id: "#IND-4420", age: 45, city: "Mumbai", glucose: 105, bp: "118/78", hr: 68, spo2: 99,
        risks: [{n: "Diabetes", v: 12, c: "#06d6a0"}, {n: "Cardio", v: 15, c: "#06d6a0"}],
        labs: [{t: "HbA1c", res: "5.4 %", ref: "< 5.7 %", st: "NORMAL"}],
        meds: [{time: "09:00 AM", name: "Multivitamin", desc: "Daily Supplement"}],
        ai: "All vitals are optimal. Preventive health markers are excellent. Maintain current yoga routine."
    },
    "Rajesh Iyer": {
        id: "#IND-7712", age: 72, city: "Chennai", glucose: 132, bp: "155/95", hr: 80, spo2: 95,
        risks: [{n: "Hypertension", v: 88, c: "#ef233c"}, {n: "Stroke Risk", v: 45, c: "#ffb703"}],
        labs: [{t: "BNP (Heart Stress)", res: "130 pg/mL", ref: "< 100", st: "HIGH"}],
        meds: [{time: "10:00 AM", name: "Amlodipine 5mg", desc: "Post Breakfast"}],
        ai: "Critical BP 155/95. AI recommends immediate rest and sodium reduction to avoid cardiovascular strain."
    }
};

let currentPatient = "Arjun Sharma";
let myChart;

// View Navigation
function switchView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    
    document.getElementById(`view-${viewId}`).classList.add('active');
    document.getElementById(`btn-${viewId}`).classList.add('active');
}

// Drawer Controls
function openPatientDrawer() { document.getElementById('patientDrawer').classList.add('open'); }
function closePatientDrawer() { document.getElementById('patientDrawer').classList.remove('open'); }

// Update UI Data
function updateUI() {
    const p = patientDB[currentPatient];
    
    // Header
    document.getElementById('disp-name').innerText = currentPatient;
    document.getElementById('disp-meta').innerText = `${p.age}y • ${p.city} • ID: ${p.id}`;
    document.getElementById('avatarCircle').innerText = currentPatient.split(" ").map(n => n[0]).join("");

    // KPIs
    document.getElementById('k-gluc').innerText = p.glucose;
    document.getElementById('k-bp').innerText = p.bp;
    document.getElementById('k-hr').innerText = p.hr;
    document.getElementById('k-spo2').innerText = p.spo2;

    // Risks & Score
    document.getElementById('risk-list').innerHTML = p.risks.map(r => `
        <div class="risk-item">
            <div class="risk-label"><span>${r.n}</span><span>${r.v}%</span></div>
            <div class="bar-bg"><div class="bar-fill" style="width:${r.v}%; background:${r.c};"></div></div>
        </div>
    `).join('');

    const avgRisk = p.risks.reduce((a, b) => a + b.v, 0) / p.risks.length;
    const score = Math.round(100 - avgRisk);
    const scoreEl = document.getElementById('healthScore');
    scoreEl.innerText = score;
    scoreEl.style.color = score > 80 ? 'var(--ok)' : (score > 60 ? 'var(--warn)' : 'var(--danger)');

    // Lab Table
    document.querySelector('#lab-table tbody').innerHTML = p.labs.map(l => `
        <tr>
            <td>${l.t}</td><td>${l.res}</td><td>${l.ref}</td>
            <td><span class="status-pill ${l.st}">${l.st}</span></td>
        </tr>
    `).join('');

    // Med List
    document.getElementById('medication-list').innerHTML = p.meds.map(m => `
        <div class="med-card">
            <div>
                <div class="med-time">${m.time}</div>
                <div class="med-name">${m.name}</div>
                <div class="med-desc">${m.desc}</div>
            </div>
            <input type="checkbox" style="width:20px; height:20px;">
        </div>
    `).join('');

    document.getElementById('ai-text').innerText = p.ai;
}

function selectPatient(name) {
    currentPatient = name;
    updateUI();
    closePatientDrawer();
}

window.onload = () => {
    // Clock
    setInterval(() => { document.getElementById('clock').innerText = new Date().toLocaleTimeString(); }, 1000);

    // Directory
    document.getElementById('patient-directory').innerHTML = Object.keys(patientDB).map(name => `
        <div class="patient-opt" onclick="selectPatient('${name}')">
            <strong>${name}</strong><br><small>${patientDB[name].city}</small>
        </div>
    `).join('');

    // Initial Chart
    const ctx = document.getElementById('glucoseChart').getContext('2d');
    myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['8 AM', '11 AM', '2 PM', '5 PM', '8 PM', '11 PM'],
            datasets: [{
                data: [110, 148, 135, 125, 155, 140],
                borderColor: '#00b4d8', tension: 0.4, fill: true, backgroundColor: 'rgba(0,180,216,0.1)'
            }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });

    updateUI();
};