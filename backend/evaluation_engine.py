import os
import time
import asyncio
from dotenv import load_dotenv
from google import genai
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

load_dotenv()

_api_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")

try:
    client = genai.Client(api_key=_api_key) if _api_key else None
except Exception:
    client = None


async def ask_gemini(context: str, question: str) -> tuple[str, float]:
    """Ask Gemini a question with context. Returns (answer, latency_ms)."""
    if not client:
        return "Error: Gemini client not initialized. Set GEMINI_API_KEY in .env", 0.0
    
    prompt = (
        f"Based on the following context, answer the question concisely and accurately.\n\n"
        f"Context:\n{context}\n\n"
        f"Question: {question}\n\n"
        f"Answer:"
    )
    
    try:
        start = time.perf_counter()
        def _generate():
            response = client.models.generate_content(
                model="gemini-2.0-flash",
                contents=prompt
            )
            return response.text
        answer = await asyncio.to_thread(_generate)
        latency = round((time.perf_counter() - start) * 1000, 2)
        return answer, latency
    except Exception as e:
        return f"Error calling Gemini: {str(e)}", 0.0


def compute_similarity(text_a: str, text_b: str) -> float:
    """Compute cosine similarity between two texts using TF-IDF."""
    try:
        vectorizer = TfidfVectorizer()
        tfidf_matrix = vectorizer.fit_transform([text_a, text_b])
        sim_matrix = cosine_similarity(tfidf_matrix)
        return round(float(sim_matrix[0][1]), 4)
    except Exception:
        return 0.0


def estimate_cost_saved(original_tokens: int, compressed_tokens: int, model: str = "gpt-4") -> dict:
    """Estimate the cost reduction from compression."""
    # Pricing per 1M input tokens
    pricing = {
        "gpt-4": 30.0, "gpt-4-turbo": 10.0, "gpt-3.5-turbo": 0.50,
        "claude-3-opus": 15.0, "claude-3-sonnet": 3.0,
        "gemini-1.5-pro": 3.50, "gemini-2.0-flash": 0.10
    }
    price = pricing.get(model, 30.0)
    original_cost = (original_tokens / 1_000_000) * price
    compressed_cost = (compressed_tokens / 1_000_000) * price
    savings = original_cost - compressed_cost
    return {
        "model": model,
        "original_cost_usd": round(original_cost, 6),
        "compressed_cost_usd": round(compressed_cost, 6),
        "savings_usd": round(savings, 6),
        "savings_pct": round((savings / max(original_cost, 0.000001)) * 100, 2)
    }


async def evaluate_accuracy(original_text: str, compressed_text: str, query: str) -> dict:
    """Full evaluation covering all 4 hackathon metrics."""
    original_tokens = len(original_text.split())
    compressed_tokens = len(compressed_text.split())
    
    # Run both queries in parallel, measuring latency
    (answer_original, latency_original), (answer_compressed, latency_compressed) = await asyncio.gather(
        ask_gemini(original_text, query),
        ask_gemini(compressed_text, query)
    )
    
    is_error = answer_original.startswith("Error") or answer_compressed.startswith("Error")
    
    # Metric 1: Compression Ratio (already computed, passed through)
    compression_ratio = round(1 - (compressed_tokens / max(original_tokens, 1)), 4)
    
    # Metric 2: Cost Reduction
    cost_analysis = estimate_cost_saved(original_tokens, compressed_tokens)
    
    # Metric 3: Reasoning Retention (cosine similarity of answers)
    similarity_score = 0.0 if is_error else compute_similarity(answer_original, answer_compressed)
    
    # Metric 4: Inference Latency Speedup
    latency_speedup = round(latency_original - latency_compressed, 2) if not is_error else 0.0
    latency_speedup_pct = round((latency_speedup / max(latency_original, 1)) * 100, 2) if latency_original > 0 else 0.0
    
    return {
        "original_answer": answer_original,
        "compressed_answer": answer_compressed,
        
        # All 4 evaluation metrics
        "metrics": {
            "compression_ratio": {
                "value": compression_ratio,
                "display": f"{round(compression_ratio * 100, 2)}%",
                "description": "Reduction in prompt size"
            },
            "cost_reduction": {
                "value": cost_analysis["savings_pct"],
                "display": f"${cost_analysis['savings_usd']:.4f}",
                "savings_pct": cost_analysis["savings_pct"],
                "description": "Estimated cost savings per prompt",
                "detail": cost_analysis
            },
            "reasoning_retention": {
                "value": similarity_score,
                "display": f"{round(similarity_score * 100, 2)}%",
                "description": "Semantic similarity of LLM answers"
            },
            "latency_speedup": {
                "value": latency_speedup,
                "display": f"{latency_speedup}ms",
                "speedup_pct": latency_speedup_pct,
                "original_latency_ms": latency_original,
                "compressed_latency_ms": latency_compressed,
                "description": "Response time improvement"
            }
        },
        
        # Legacy fields for backward compatibility
        "similarity_score": similarity_score,
        "accuracy_retained": f"{round(similarity_score * 100, 2)}%",
        "latency_original_ms": latency_original,
        "latency_compressed_ms": latency_compressed,
        "latency_speedup_ms": latency_speedup
    }
