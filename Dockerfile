FROM python:3.12-slim@sha256:df5f432ededef71dda688441d1e57f631b2427541ac6cce5cf65da41745d3f76

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    ATLAS_HOST=127.0.0.1 \
    ATLAS_PORT=8899 \
    ATLAS_GATE_MODE=enforce \
    ATLAS_DATA_DIR=/app/data

WORKDIR /app

# Copy the open-source Pre-Trade Risk Gate, optional demo UI, and examples (zero pip deps)
COPY pyproject.toml ./pyproject.toml
COPY atlas_risk_guard/ ./atlas_risk_guard/
COPY adapter/ ./adapter/
COPY config/ ./config/
COPY web/ ./web/
COPY examples/ ./examples/
COPY LICENSE ./LICENSE

RUN mkdir -p /app/data && useradd --create-home --uid 10001 atlas && chown -R atlas:atlas /app
USER atlas

EXPOSE 8899

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8899/health', timeout=2)" || exit 1

# Production entrypoint: clean authenticated risk gate with ZERO synthetic/demo data.
# For the interactive web UI preview with synthetic demo data, override CMD with:
#   python -u adapter/demo_server.py
CMD ["python", "-u", "-m", "atlas_risk_guard.server"]
