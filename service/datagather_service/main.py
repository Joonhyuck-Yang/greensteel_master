from app.main import app  # noqa: F401

if __name__ == "__main__":  # pragma: no cover
    import os
    import uvicorn

    port = int(os.getenv("PORT", "8083"))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)


