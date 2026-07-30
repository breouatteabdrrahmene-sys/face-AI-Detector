from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
from transformers import pipeline
import io


app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


print("Loading AI model...")
classifier = pipeline(
    "image-classification",
    model="google/vit-base-patch16-224"
)

print("AI MODEL READY")


@app.get("/")
def home():
    return {
        "message": "AI Face Detector Backend is Running!"
    }


@app.post("/analyze")
async def analyze(file: UploadFile = File(...)):

    image_bytes = await file.read()

    image = Image.open(
        io.BytesIO(image_bytes)
    ).convert("RGB")


    result = classifier(image)


    print(result)


    return {
        "result": result[0]["label"],
        "confidence": str(round(result[0]["score"] * 100, 2)) + "%"
    }