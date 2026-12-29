const button = document.getElementById("downloadBtn");
const input = document.getElementById("videoUrl");
const message = document.getElementById("message");
const result = document.getElementById("result");

button.addEventListener("click", async () => {
  const url = input.value.trim();

  result.innerHTML = "";

  if (!/^https:\/\/(www\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+/.test(url)) {
    message.textContent = "Please enter a valid X video link.";
    return;
  }

  button.disabled = true;
  button.textContent = "Getting video...";
  message.textContent = "Please wait...";

  try {
    const response = await fetch("/api/download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url })
    });

    if (!response.ok) {
      throw new Error("Video unavailable or download failed.");
    }

    const blob = await response.blob();
    const videoURL = URL.createObjectURL(blob);

    const video = document.createElement("video");
    video.src = videoURL;
    video.controls = true;
    video.style.width = "100%";
    video.style.marginTop = "20px";

    const link = document.createElement("a");
    link.href = videoURL;
    link.download = "kwizeratech-video.mp4";
    link.textContent = "Download Video";
    link.style.display = "block";
    link.style.padding = "15px";
    link.style.marginTop = "15px";
    link.style.background = "#ffe66d";
    link.style.color = "#171717";
    link.style.textAlign = "center";
    link.style.fontWeight = "bold";
    link.style.border = "2px solid #171717";
    link.style.borderRadius = "12px";

    result.append(video, link);
    message.textContent = "Your video is ready!";
  } catch (error) {
    message.textContent = error.message;
  } finally {
    button.disabled = false;
    button.textContent = "Get Video";
  }
});
