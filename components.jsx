fastapi==0.115.0
uvicorn[standard]==0.30.6
pydantic==2.9.2
pydantic-settings==2.5.2

# Database
asyncpg==0.29.0
sqlalchemy[asyncio]==2.0.36
alembic==1.13.3

# Message queue
aio-pika==9.4.3        # RabbitMQ AMQP client

# S3 / MinIO
boto3==1.35.0
aiobotocore==2.15.0

# HTTP client (AI Sandbox calls)
httpx==0.27.2

# Observability
prometheus-fastapi-instrumentator==7.0.0
structlog==24.4.0

# Utils
python-dotenv==1.0.1
tenacity==9.0.0        # retry logic
