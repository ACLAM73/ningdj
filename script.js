// Birthday countdown: December 12. If this year's birthday has passed, count down to next year.
const target = (() => {
  const now = new Date();
  let year = now.getFullYear();
  const candidate = new Date(year, 11, 12, 0, 0, 0);
  if (now >= candidate) year += 1;
  return new Date(year, 11, 12, 0, 0, 0);
})();

const pad = n => String(n).padStart(2, "0");
function updateCountdown() {
  const now = new Date();
  let remaining = Math.max(0, target - now);
  const days = Math.floor(remaining / 86400000); remaining %= 86400000;
  const hours = Math.floor(remaining / 3600000); remaining %= 3600000;
  const minutes = Math.floor(remaining / 60000); remaining %= 60000;
  const seconds = Math.floor(remaining / 1000);
  document.getElementById("days").textContent = pad(days);
  document.getElementById("hours").textContent = pad(hours);
  document.getElementById("minutes").textContent = pad(minutes);
  document.getElementById("seconds").textContent = pad(seconds);
  const date = target.getFullYear();
  document.querySelector(".birthday-date").innerHTML = `12 DECEMBER ${date} <span>✦</span>`;
  if (target.toDateString() === now.toDateString()) {
    document.getElementById("count-label").textContent = "IT'S YOUR BIRTHDAY — LET'S CELEBRATE!";
    document.querySelector(".cta").textContent = "HAPPY BIRTHDAY, KING! ♛";
  }
}
updateCountdown();
setInterval(updateCountdown, 1000);
