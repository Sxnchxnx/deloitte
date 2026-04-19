const dashboard = document.getElementById("dashboard");

const factoryNames = [
  "Daikibo Factory Meiyo",
  "Daikibo Factory Seiko",
  "Daikibo Berlin",
  "Daikibo Shenzhen"
];

const machineNames = [
  "CNC", "LaserCutter", "HeavyDutyDrill", "SpotWelder",
  "LaserWelder", "MetalPress", "Furnace", "ConveyorBelt", "AirWrench"
];

// Generate random status
function getStatus() {
  const rand = Math.random();
  if (rand < 0.7) return "Healthy";
  if (rand < 0.9) return "Warning";
  return "Unhealthy";
}

// Generate time text
function getTime() {
  return Math.floor(Math.random() * 10 + 1) + " min ago";
}

function render() {
  dashboard.innerHTML = "";

  factoryNames.forEach((factory, fIndex) => {
    const factoryDiv = document.createElement("div");
    factoryDiv.className = "card";

    const machinesContainer = document.createElement("div");
    machinesContainer.classList.add("hidden");

    const factoryStatus = Math.random() > 0.2 ? "Healthy" : "Unhealthy";

    factoryDiv.innerHTML = `
      <div class="row">
        <div class="left">
          <span class="icon ${factoryStatus === "Healthy" ? "healthy" : "unhealthy"}">
            ${factoryStatus === "Healthy" ? "✔" : "❌"}
          </span>
          <strong>${factory}</strong>
        </div>
        <div>
          <span class="small">Last update: &lt;1 min ago</span>
          <span>▶</span>
        </div>
      </div>
    `;

    factoryDiv.onclick = () => {
      machinesContainer.classList.toggle("hidden");
    };

    machineNames.forEach((machine, mIndex) => {
      const machineDiv = document.createElement("div");
      machineDiv.className = "card machine";

      const historyContainer = document.createElement("div");
      historyContainer.classList.add("hidden");

      const status = getStatus();

      machineDiv.innerHTML = `
        <div class="row">
          <div class="left">
            <span class="icon ${status === "Healthy" ? "healthy" : "unhealthy"}">
              ${status === "Healthy" ? "✔" : "❌"}
            </span>
            ${machine}
          </div>
          <div>
            <span class="small">Last update: ${getTime()}</span>
            <span>▶</span>
          </div>
        </div>
      `;

      machineDiv.onclick = (e) => {
        e.stopPropagation();
        historyContainer.classList.toggle("hidden");
      };

      // History items
      for (let i = 0; i < 2; i++) {
        const hist = document.createElement("div");
        hist.className = "card history";

        const histStatus = getStatus();

        hist.innerHTML = `
          <div class="row">
            <div class="left">
              <span class="icon ${histStatus === "Healthy" ? "healthy" : "unhealthy"}">
                ${histStatus === "Healthy" ? "✔" : "❌"}
              </span>
              Status: ${histStatus}
            </div>
            <div class="small">${getTime()}</div>
          </div>
        `;

        historyContainer.appendChild(hist);
      }

      // Load more button
      const btn = document.createElement("button");
      btn.innerText = "Load More";
      btn.onclick = (e) => {
        e.stopPropagation();
        const extra = document.createElement("div");
        extra.className = "card history";
        extra.innerHTML = `
          <div class="row">
            <div class="left">
              <span class="icon healthy">✔</span>
              Status: Healthy
            </div>
            <div class="small">${getTime()}</div>
          </div>
        `;
        historyContainer.appendChild(extra);
      };

      historyContainer.appendChild(btn);

      machineDiv.appendChild(historyContainer);
      machinesContainer.appendChild(machineDiv);
    });

    dashboard.appendChild(factoryDiv);
    dashboard.appendChild(machinesContainer);
  });
}

// Refresh every 5 sec
setInterval(render, 5000);
render();