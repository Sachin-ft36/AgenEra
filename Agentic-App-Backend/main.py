import os
import subprocess
import tempfile
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from youtubesearchpython import VideosSearch

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BOOTCAMP_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

class CodeRequest(BaseModel):
    code: str

import json

CURRICULUM_FILE = os.path.join(os.path.dirname(__file__), "curriculum.json")

def load_curriculum():
    if os.path.exists(CURRICULUM_FILE):
        with open(CURRICULUM_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return {"phases": []}

@app.get("/api/curriculum")
def get_curriculum():
    return load_curriculum()

@app.get("/api/day/{day_id}")
def get_day_info(day_id: str):
    curriculum = load_curriculum()
    for phase in curriculum.get("phases", []):
        for month in phase.get("months", []):
            for week in month.get("weeks", []):
                for day in week.get("days", []):
                    if day.get("id") == day_id:
                        return day
    return {"error": "Day not found", "id": day_id}

@app.get("/api/youtube-search")
def youtube_search(q: str):
    try:
        videosSearch = VideosSearch(q, limit=10)
        results = videosSearch.result()
        # Parse minimal info to send back
        formatted = []
        for r in results.get("result", []):
            formatted.append({
                "id": r.get("id"),
                "title": r.get("title"),
                "thumbnail": r.get("thumbnails", [{}])[0].get("url") if r.get("thumbnails") else "",
                "channel": r.get("channel", {}).get("name"),
                "duration": r.get("duration")
            })
        return {"results": formatted}
    except Exception as e:
        return {"error": str(e), "results": []}

@app.post("/api/run-code")
def run_code(request: CodeRequest):
    with tempfile.NamedTemporaryFile(suffix=".py", delete=False, mode="w", encoding="utf-8") as temp_file:
        temp_file.write(request.code)
        temp_file_path = temp_file.name

    try:
        result = subprocess.run(
            ["python", temp_file_path],
            capture_output=True,
            text=True,
            timeout=5
        )
        output = result.stdout + result.stderr
        success = result.returncode == 0
    except subprocess.TimeoutExpired:
        output = "Error: Execution timed out (5s limit)"
        success = False
    except Exception as e:
        output = f"Error: {str(e)}"
        success = False
    finally:
        os.remove(temp_file_path)

    return {"output": output, "success": success}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
