const prayerIds = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
const dateElem = document.getElementById("date");
const streakElem = document.getElementById("streak");

const today = new Date().toISOString().split("T")[0];
dateElem.textContent = "Date: " + today;

let data = JSON.parse(localStorage.getItem("prayerData")) || {
  streak: 0,
  lastDate: null,
  completed: {}
};

// Check if the user skipped a day
if (data.lastDate && data.lastDate !== today) {
  const last = new Date(data.lastDate);
  const now = new Date(today);

  const diff = (now - last) / (1000 * 60 * 60 * 24); // Difference in days

  if (diff > 1) {
    data.streak = 0;
    data.lastDate = null;
  }
}

// Load today's progress
prayerIds.forEach(id => {
  const checkbox = document.getElementById(id);
  checkbox.checked = data.completed[today]?.includes(id) || false;
  checkbox.addEventListener("change", () => updateProgress());
});

streakElem.textContent = data.streak;

// Update progress and streak
function updateProgress() {
  if (!data.completed[today]) data.completed[today] = [];

  data.completed[today] = prayerIds.filter(id => document.getElementById(id).checked);

  const allChecked = prayerIds.every(id => data.completed[today].includes(id));

  if (allChecked && data.lastDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yDate = yesterday.toISOString().split("T")[0];

    if (data.lastDate === yDate) {
      data.streak += 1;
    } else {
      data.streak = 1;
    }

    data.lastDate = today;
  } else if (!allChecked && data.lastDate === today) {
    data.streak -= 1;
    data.lastDate = null;
  }

  localStorage.setItem("prayerData", JSON.stringify(data));
  streakElem.textContent = data.streak;
}
