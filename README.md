Order Service – Spring Boot Microservice

This is the Order Service for the multi-language e-commerce microservices project.
It provides REST APIs for managing customer orders and connects to a MySQL database.
The service is also fully prepared for Docker deployment.

🚀 Features Implemented
✔ Basic CRUD Endpoints

GET /orders/ → Service status

GET /orders/hello → Simple health check

GET /orders/all → Returns all orders from MySQL

POST /orders/add → Adds a new order to the database

✔ Backend–Frontend Connection

A frontend React page (Orders.jsx) successfully connects to:

http://localhost:8080/orders


Using functions from:

frontend/src/services/orderService.js

✔ MySQL Integration

The service uses Spring Data JPA with MySQL.
Database connection is configured in:

src/main/resources/application.properties

✔ CORS Enabled

The backend allows requests from the frontend (Vite on port 3000):

@CrossOrigin(origins = "http://localhost:3000")

✔ Dockerfile Added

A working Dockerfile is included to package the backend into a container:

FROM eclipse-temurin:17-jdk-alpine
WORKDIR /app
COPY target/order-service-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]

📦 How to Run the Service Locally
1️⃣ Build the project

Run inside the order-service folder:

mvn clean package


This creates:

target/order-service-1.0.0.jar

2️⃣ Run the backend
mvn spring-boot:run


The backend starts at:

http://localhost:8080

🐳 How to Run Using Docker
1️⃣ Build the Docker image
docker build -t order-service .

2️⃣ Run the container
docker run -p 8080:8080 order-service


The service is now available at:

http://localhost:8080/orders/all

📁 Project Structure
order-service/
│
├── src/
│   ├── main/java/com/example/orderservice/
│   │   ├── controller/OrderController.java
│   │   ├── model/Order.java
│   │   └── repository/OrderRepository.java
│   └── resources/application.properties
│
├── Dockerfile
├── pom.xml
└── README.md  ← YOU ARE HERE

📌 What I Completed (for the team)

Implemented Spring Boot order service

Added REST controllers, model, repository

Integrated MySQL

Verified backend + frontend communication

Created orderService.js on frontend

Created Orders.jsx UI page

Added CORS

Created Dockerfile for backend containerization

Tested service locally