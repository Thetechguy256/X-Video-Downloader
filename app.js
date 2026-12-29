const form = document.getElementById("download-form");
const input = document.getElementById("post-url");
const button = document.getElementById("get-btn");
const statusBox = document.getElementById("status");
const result = document.getElementById("result");
const downloadLink = document.getElementById("download-link");
document.getElementById("year").textContent = new Date().getFullYear();

function validXUrl(raw) {
  try {
    const u = new URL(raw);
    const host = u.hostname.toLowerCase().replace(/^www\./, "");
    return ["x.com", "twitter.com", "mobile.twitter.com"].includes(host) &&
      /\/[^/]+\/status\/\d+/.test(u.pathname);
  } catch { return false; }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  result.hidden = true;
  statusBox.className = "status";
  if (!validXUrl(input.value.trim())) {
    statusBox.textContent = "Please enter a valid public X post link, for example https://x.com/name/status/123456789";
    statusBox.classList.add("error");
    return;
  }
  button.disabled = true;
  button.textContent = "Preparing…";
  statusBox.textContent = "Connecting to the downloader service…";
  statusBox.classList.add("info");
  try {
    const response = await fetch("/api/download", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({url: input.value.trim()})
    });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.error || "The video could not be prepared. Check the link and try again.");
    }
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    downloadLink.href = objectUrl;
    downloadLink.download = "kwizeratech-x-video.mp4";
    result.hidden = false;
    statusBox.textContent = "";
  } catch (error) {
    statusBox.textContent = error.message.includes("Failed to fetch")
      ? "The downloader service is not connected yet. Deploy the backend and set the API address as explained in README.txt."
      : error.message;
    statusBox.classList.add("error");
  } finally {
    button.disabled = false;
    button.textContent = "Get video";
  }
});
