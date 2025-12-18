# Roadmap d'Optimisation du Projet

Voici les prochaines étapes recommandées pour rendre l'architecture microservices robuste et prête pour la production.

## 1. API Gateway (Spring Cloud Gateway)
**Priorité : Haute**
- **Objectif** : Créer un point d'entrée unique pour tous les clients (Web, Mobile).
- **Avantages** :
  - Masque la complexité interne (plus besoin de connaître les ports 9091, 8082...).
  - Routage dynamique via Eureka.
  - Gestion centralisée de la sécurité (JWT), des CORS, et du Rate Limiting.

## 2. Config Server (Spring Cloud Config)
**Priorité : Moyenne**
- **Objectif** : Centraliser la configuration de tous les microservices.
- **Avantages** :
  - Plus de fichiers `application.properties` dispersés.
  - Changement de configuration à chaud sans redémarrage (avec Spring Cloud Bus).
  - Gestion des versions de configuration via Git.

## 3. Circuit Breaker (Resilience4j)
**Priorité : Moyenne**
- **Objectif** : Protéger le système contre les pannes en cascade.
- **Avantages** :
  - Si `restaurant-service` est lent ou HS, `reservation-service` ne plante pas mais renvoie une réponse par défaut.
  - Permet au système de "cicatriser" (self-healing).

## 4. Distributed Tracing (Zipkin & Micrometer)
**Priorité : Basse (mais utile pour le debug)**
- **Objectif** : Suivre les requêtes à travers les différents services.
- **Avantages** :
  - Visualisation des latences.
  - Identification rapide des goulots d'étranglement.

## 5. Sécurité (Keycloak ou OAuth2 Resource Server)
**Priorité : Haute (si mise en production)**
- **Objectif** : Sécuriser les APIs.
- **Avantages** :
  - Authentification unique (SSO).
  - Gestion fine des rôles et permissions.
