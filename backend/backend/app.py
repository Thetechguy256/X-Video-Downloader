import os
import re
import tempfile
import subprocess
from flask import Flask, request, send_file, jsonify, after_this_request
from flask_cors import CORS

app = Flask(__name__)

CORS(app, origins=os.getenv("ALLOWED_ORIGIN", "*"))

def valid_x_url(url):
    return (
        url.startswith(("https://x.com/", "https://www.x.com/",
                        "https://twitter.com/", "https://www.twitter.com/"))
        and re.search(r"/status/\d+", url)
    )

@app.route("/health")
def health():
    return jsonify({"status": "online"})

@app.route("/api/download", methods=["POST"])
def download():
    data = request.get_json(silent=True) or {}
    url = data.get("url", "")

    if not valid_x_url(url):
        return jsonify({"error": "Enter a valid public X video URL."}), 400

    folder = tempfile.mkdtemp()

    try:
        output = os.path.join(folder, "video.%(ext)s")

        subprocess.run(
            ["yt-dlp", "--no-playlist", "-f", "mp4/best",
             "-o", output, url],
            check=True, timeout=90,
            capture_output=True
        )

        files = [f for f in os.listdir(folder) if f.endswith(".mp4")]
        if not files:
            raise Exception("No MP4 video was found.")

        path = os.path.join(folder, files[0])

        @after_this_request
        def cleanup(response):
            import shutil
            shutil.rmtree(folder, ignore_errors=True)
            return response

        return send_file(path, mimetype="video/mp4",
                         as_attachment=True,
                         download_name="kwizeratech-video.mp4")

    except Exception:
        import shutil
        shutil.rmtree(folder, ignore_errors=True)
        return jsonify({"error": "Video unavailable or downloading failed."}), 400

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=10000)
