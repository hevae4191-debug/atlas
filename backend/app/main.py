from fastapi import FastAPI

app = FastAPI(title="ATLAS API")


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}