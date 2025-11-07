# 🚀 Price Alert Monitor System (Microservice Architecture)

This project showcases a Microservice architecture built using NestJS, RabbitMQ, and PostgreSQL. It monitors real-time price changes and a TODO part that will send email notifications when user-defined price targets are met.

## 🌟 Architecture Overview

The system consists of three independent services, each with a distinct set of responsibilities:

| Service | Role | Technologies |
| :--- | :--- | :--- |
| **`price-alert-api`** | **API Gateway & Scheduler & WebSocket Server** | NestJS, TypeORM (PostgreSQL), RabbitMQ Client, Socket.IO |
| **`price-checker-service`** | **Price Checker Microservice** | NestJS, RabbitMQ Consumer/Client |
| **`notification-service`** | **Notification Microservice** | NestJS, RabbitMQ Consumer |

## 🛠️ Setup and Installation

To run this project locally, you must first ensure the following prerequisites are met:

### Prerequisites

1.  Node.js (v18+) and npm
2.  NestJS CLI (`npm install -g @nestjs/cli`)
3.  Docker (or separate running instances of PostgreSQL and RabbitMQ)

### Step 1: Initialize Database and Message Queue (Docker)

**🚨 IMPORTANT:** The PostgreSQL container is mapped to host port **5433**. Your `.env` files must reflect this change.


### Step 1: Initialize Database and Message Queue (Docker)

Start the essential RabbitMQ and PostgreSQL services using Docker.

```bash
# If you use Docker Compose, one command is enough:
# docker-compose up -d

# Or, start manually:
# PostgreSQL
docker run --name postgres_db -e POSTGRES_PASSWORD=postgres -p 5433:5432 -d postgres

# RabbitMQ (Management interface is on port 15672)
docker run -d --hostname my-rabbit --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3-management
