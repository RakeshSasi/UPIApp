from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    DATABASE_URL: str = "sqlite:///./upi_payments.db"
    CORS_ORIGINS: list[str] = ["http://localhost:3000"]
    FRONTEND_BASE_URL: str = "http://localhost:3000"

    class Config:
        env_file = ".env"


settings = Settings()
