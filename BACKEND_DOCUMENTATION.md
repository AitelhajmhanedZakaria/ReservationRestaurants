# Documentation Backend - ReservationRestaurants

Ce document détaille l'architecture, les services et les APIs du projet **ReservationRestaurants**.

## 🏗 Architecture

Le projet suit une architecture **Microservices** basée sur l'écosystème **Spring Cloud**.

### Composants Principaux
1.  **Discovery Service (Eureka Server)** : Registre de services pour la découverte dynamique.
2.  **Restaurant Service** : Gestion des restaurants (CRUD).
3.  **Reservation Service** : Gestion des réservations et orchestration.

### Technologies
-   **Java 21**
-   **Spring Boot 3.3.5**
-   **Spring Cloud 2023.0.3** (Netflix Eureka, OpenFeign)
-   **H2 Database** (Base de données en mémoire)
-   **Spring Data JPA** (Persistance)
-   **Spring Validation** (Validation des données)
-   **SpringDoc OpenAPI** (Swagger UI)

---

## 🚀 Services & Ports

| Service | Port | URL Locale | Description |
| :--- | :--- | :--- | :--- |
| **Discovery Service** | `8761` | `http://localhost:8761` | Tableau de bord Eureka |
| **Restaurant Service** | `9091` | `http://localhost:9091` | API Restaurants |
| **Reservation Service** | `8082` | `http://localhost:8082` | API Réservations |

---

## 📚 API Reference

### 1. Restaurant Service (`:9091`)

#### Modèle de Données (`Restaurant`)
```json
{
  "id": 1,
  "name": "Luigi's Trattoria",
  "address": "123 Pasta Lane",
  "type": "Italian",
  "rating": 4.5
}
```

#### Endpoints
-   **GET** `/restaurants` : Liste tous les restaurants.
-   **GET** `/restaurants/{id}` : Récupère un restaurant par ID.
-   **POST** `/restaurants` : Crée un nouveau restaurant.
    -   *Body* : JSON Restaurant (sans ID).
    -   *Validation* : `name`, `address`, `type` requis. `rating` entre 0 et 5.
-   **PUT** `/restaurants/{id}` : Met à jour un restaurant existant.
-   **DELETE** `/restaurants/{id}` : Supprime un restaurant.

---

### 2. Reservation Service (`:8082`)

#### Modèle de Données (`Reservation`)
```json
{
  "id": "uuid-string",
  "restaurantId": 1,
  "customerName": "John Doe",
  "reservationTime": "2023-12-25T19:00:00",
  "numberOfGuests": 2
}
```

#### Endpoints
-   **GET** `/reservations` : Liste toutes les réservations.
-   **POST** `/reservations` : Crée une nouvelle réservation.
    -   *Body* : JSON Reservation (sans ID).
    -   *Logique* : Vérifie si le `restaurantId` existe via le Restaurant Service.
    -   *Validation* : `customerName`, `reservationTime` requis. `numberOfGuests` >= 1.
-   **PUT** `/reservations/{id}` : Met à jour une réservation.
-   **DELETE** `/reservations/{id}` : Annule une réservation.
-   **GET** `/reservations/restaurants` : Proxy pour lister les restaurants disponibles (via Feign Client). 

---

## 🛠 Comment Lancer le Projet

L'ordre de démarrage est important :

1.  **Lancer Discovery Service**
    -   Classe : `DiscoveryServiceApplication`
    -   Attendre que le log affiche "Started DiscoveryServiceApplication".

2.  **Lancer Restaurant Service**
    -   Classe : `RestaurantServiceApplication`
    -   Vérifier l'enregistrement sur `http://localhost:8761`.

3.  **Lancer Reservation Service**
    -   Classe : `ReservationServiceApplication`
    -   Vérifier l'enregistrement sur `http://localhost:8761`.

## 🧪 Tests & Documentation API (Swagger)

Chaque service expose sa propre interface Swagger UI pour tester les endpoints directement dans le navigateur :

-   **Restaurant Service** : [http://localhost:9091/swagger-ui.html](http://localhost:9091/swagger-ui.html)
-   **Reservation Service** : [http://localhost:8082/swagger-ui.html](http://localhost:8082/swagger-ui.html)
