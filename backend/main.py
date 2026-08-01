import nltk
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, List
from dotenv import load_dotenv

load_dotenv()

from compression_engine import compress_text, COMPRESSION_LEVELS, MODEL_PRICING
from evaluation_engine import evaluate_accuracy


@asynccontextmanager
async def lifespan(app: FastAPI):
    nltk.download('punkt_tab', quiet=True)
    nltk.download('stopwords', quiet=True)
    nltk.download('averaged_perceptron_tagger_eng', quiet=True)
    yield


app = FastAPI(
    title="NexusZip API",
    description="Ultra-Low Resource LLM Context Compression Engine",
    version="2.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --- Request Models ---
class CompressRequest(BaseModel):
    text: str
    target_ratio: float = 0.3
    level: Optional[str] = None  # light, medium, aggressive, extreme
    model: str = "gpt-4"  # for cost estimation

class EvaluateRequest(BaseModel):
    original_text: str
    compressed_text: str
    query: str

class BatchCompressRequest(BaseModel):
    texts: List[str]
    level: Optional[str] = "medium"
    model: str = "gpt-4"


# --- Endpoints ---
@app.get("/")
def root():
    return {"status": "ok", "service": "NexusZip API", "version": "2.0.0"}


@app.get("/api/config")
def get_config():
    """Return available compression levels and model pricing."""
    return {
        "compression_levels": {
            name: {"target_ratio": info["target_ratio"], "description": info["description"]}
            for name, info in COMPRESSION_LEVELS.items()
        },
        "supported_models": list(MODEL_PRICING.keys()),
        "model_pricing": MODEL_PRICING
    }


@app.post("/api/compress")
def compress_api(req: CompressRequest):
    try:
        result = compress_text(
            text=req.text,
            target_ratio=req.target_ratio,
            level=req.level,
            model=req.model
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/evaluate")
async def evaluate_api(req: EvaluateRequest):
    try:
        result = await evaluate_accuracy(
            original_text=req.original_text,
            compressed_text=req.compressed_text,
            query=req.query
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/batch-compress")
def batch_compress_api(req: BatchCompressRequest):
    """Compress multiple texts in batch."""
    try:
        results = []
        total_original = 0
        total_compressed = 0
        total_saved = 0
        
        for i, text in enumerate(req.texts):
            result = compress_text(text=text, level=req.level, model=req.model)
            total_original += result["original_tokens"]
            total_compressed += result["compressed_tokens"]
            total_saved += result["tokens_saved"]
            results.append({
                "index": i,
                "original_tokens": result["original_tokens"],
                "compressed_tokens": result["compressed_tokens"],
                "compression_ratio": result["compression_ratio"],
                "compressed_text": result["compressed_text"]
            })
        
        return {
            "results": results,
            "summary": {
                "total_texts": len(req.texts),
                "total_original_tokens": total_original,
                "total_compressed_tokens": total_compressed,
                "total_tokens_saved": total_saved,
                "avg_compression_ratio": round(1 - (total_compressed / max(total_original, 1)), 4)
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
