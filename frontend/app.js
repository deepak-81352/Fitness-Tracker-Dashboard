const API_URL = "https://fitness-tracker-api.onrender.com/api";

let chart; // global chart

// ✅ Add Activity
async function addActivity() {
  const type = document.getElementById("type").value;
  const duration = document.getElementById("duration").value;
  const calories = document.getElementById("calories").value;

  if (!type || !duration || !calories) {
    alert("Please fill all fields");
    return;
  }

  await fetch(`${API_URL}/activities`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, duration, calories })
  });

  loadActivities();
}

// ✅ Set Goals
async function setGoals() {
  const calories = document.getElementById("goalCalories").value;
  const duration = document.getElementById("goalDuration").value;

  await fetch(`${API_URL}/goals`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ calories, duration })
  });

  alert("✅ Goals set successfully!");
  loadActivities();
}

// ✅ Load Activities + Goals
async function loadActivities() {
  const res = await fetch(`${API_URL}/activities`);
  const activities = await res.json();

  const goalRes = await fetch(`${API_URL}/goals`);
  const goals = await goalRes.json();

  const tbody = document.querySelector("#activityTable tbody");
  tbody.innerHTML = "";

  activities.forEach(act => {
    const row = `<tr>
      <td>${act.type}</td>
      <td>${act.duration} min</td>
      <td>${act.calories} kcal</td>
      <td>${new Date(act.date).toLocaleString()}</td>
      <td><button onclick="deleteActivity(${act.id})">❌</button></td>
    </tr>`;
    tbody.innerHTML += row;
  });

  updateChart(activities, goals);
}

// ✅ Delete Activity
async function deleteActivity(id) {
  await fetch(`${API_URL}/activities/${id}`, { method: "DELETE" });
  loadActivities();
}

// ✅ Update Chart
function updateChart(activities, goals) {
  const labels = activities.map(a => new Date(a.date).toLocaleDateString());
  const calories = activities.map(a => a.calories);
  const durations = activities.map(a => a.duration);

  const ctx = document.getElementById("progressChart").getContext("2d");
  if (chart) chart.destroy();

  const datasets = [
    {
      label: "Calories Burned",
      data: calories.reverse(),
      borderColor: "red",
      backgroundColor: "rgba(255,0,0,0.2)",
      fill: true,
      tension: 0.3
    },
    {
      label: "Duration (min)",
      data: durations.reverse(),
      borderColor: "blue",
      backgroundColor: "rgba(0,0,255,0.2)",
      fill: true,
      tension: 0.3
    }
  ];

  if (goals.calories) {
    datasets.push({
      label: "Calories Goal",
      data: Array(labels.length).fill(goals.calories),
      borderColor: "green",
      borderDash: [5, 5],
      fill: false
    });
  }

  if (goals.duration) {
    datasets.push({
      label: "Duration Goal",
      data: Array(labels.length).fill(goals.duration),
      borderColor: "orange",
      borderDash: [5, 5],
      fill: false
    });
  }

  chart = new Chart(ctx, {
    type: "line",
    data: { labels: labels.reverse(), datasets },
    options: { responsive: true, scales: { y: { beginAtZero: true } } }
  });
}

// ✅ Initial Load
loadActivities();
