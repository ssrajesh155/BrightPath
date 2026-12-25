# Multi-stage Dockerfile for BrightPath Spring Boot Backend (Render / Koyeb / Cloud Run ready)
FROM maven:3.9-eclipse-temurin-24 AS build
WORKDIR /app

COPY pom.xml .
RUN mvn -B -q dependency:go-offline

COPY src ./src
RUN mvn -B -q clean package -DskipTests

FROM eclipse-temurin:24-jre
WORKDIR /app

COPY --from=build /app/target/*.jar app.jar

# Tuned for Render Free Tier (512 MB RAM)
ENV JAVA_TOOL_OPTIONS="-Xms128m -Xmx340m -XX:+UseSerialGC"
EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
