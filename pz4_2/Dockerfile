# === Stage 1: Python gRPC server (збирання всіх залежностей) ===
FROM python:3.11-slim AS python-server

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY grpc-server/ ./grpc-server/

# === Stage 2: Envoy + Python server ===
FROM envoyproxy/envoy:v1.28.0

# Встановлюємо Python і tini (мінімальний init-процес)
RUN apt-get update && \
    apt-get install -y python3 python3-pip tini && \
    apt-get clean

# Копіюємо Python залежності та код
COPY --from=python-server /usr/local/lib/python3.11/site-packages /usr/local/lib/python3.11/site-packages
COPY --from=python-server /usr/local/bin /usr/local/bin
COPY --from=python-server /app/grpc-server /app/grpc-server

# Копіюємо конфіг Envoy
COPY envoy/envoy.yaml /app/envoy/envoy.yaml

# Робоча директорія
WORKDIR /app

# tini як PID 1 — керує сигналами
ENTRYPOINT ["/usr/bin/tini", "--"]

# Запуск двох процесів через shell
CMD ["sh", "-c", "python3 grpc-server/server.py & envoy -c /app/envoy/envoy.yaml --log-level debug"]
