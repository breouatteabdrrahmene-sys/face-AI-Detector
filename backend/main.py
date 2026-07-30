from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import requests
import shutil
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Sightengine API
API_USER = "91782153"
API_SECRET = "n6Cu9TWY5x2a6ZsQTYVBXVjvemzeWRiC"


@app.get("/")
def home():
    return {"message": "Backend Running"}


@app.post("/analyze")
async def analyze(file: UploadFile = File(...)):

    temp_file = "temp_image.jpg"

    # حفظ الصورة مؤقتا
    with open(temp_file, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # إرسال الصورة إلى Sightengine
    response = requests.post(
        "https://api.sightengine.com/1.0/check.json",
        files={
            "media": open(temp_file, "rb")
        },
        data={
            "models": "genai",
            "api_user": API_USER,
            "api_secret": API_SECRET
        }
    )

    # حذف الصورة المؤقتة
    os.remove(temp_file)

    data = response.json()

    print(data)

    # استخراج النتيجة بأمان
    ai_score = data.get("type", {}).get("ai_generated", 0)

    human_score = 1 - ai_score

    if ai_score > human_score:
        result = "AI GENERATED FACE"
        confidence = ai_score
    else:
        result = "REAL FACE"
        confidence = human_score

    return {
        "result": result,
        "confidence": f"{confidence * 100:.2f}%",
        "details": data
    }