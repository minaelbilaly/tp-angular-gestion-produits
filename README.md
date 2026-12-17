# TP Angular 19 — Application de Gestion de Produits

Application Angular 19 **Standalone** (sans NgModule) avec Bootstrap 5, routage,
`@if / @for / @else`, service injectable, `HttpClient` + RxJS et backend REST (CORS).
Les 3 exercices d'approfondissement sont inclus : **formulaire d'ajout**, **bascule de
sélection (PUT)** et **filtre dynamique**.

## Structure

```
tp-angular/
├── inset-app/        # Frontend Angular 19 (port 4200)
├── backend-node/     # Backend de test sans dépendance (port 8083)  ← le plus simple
├── backend-spring/   # Backend Spring Boot + H2 (port 8083)         ← version du TP
└── README.md
```

## Prérequis

- Node.js 18.19+ (testé avec Node 22) et npm
- (Optionnel) Java 17 + Maven pour le backend Spring Boot

## Lancer le projet

### 1. Backend (choisir UN des deux, port 8083)

```bash
# Option A — Node (aucune installation de paquets)
cd backend-node
npm start

# Option B — Spring Boot
cd backend-spring
mvn spring-boot:run
```

Test : http://localhost:8083/products doit renvoyer du JSON.

### 2. Frontend

```bash
cd inset-app
npm install
npm start          # = ng serve
```

Ouvrir http://localhost:4200

## Ce qui est implémenté

| Étape | Contenu | Fichier |
|---|---|---|
| 1 | Projet standalone | `inset-app/` |
| 2 | Bootstrap + Icons | `src/styles.css` |
| 3 | Routes + navbar | `app.routes.ts`, `app.component.html` |
| 4 | `@if` / `@for` / `@else` | `products.component.html` |
| 5-6 | Service + HttpClient + Observables | `services/product.service.ts` |
| CORS | `@CrossOrigin("*")` / en-têtes CORS | `backend-spring/…`, `backend-node/server.js` |
| Ex. 1 | Formulaire d'ajout (`ngModel`, POST) | `products.component.*` |
| Ex. 2 | Clic sur le badge → PUT | `handleToggle()` |
| Ex. 3 | Filtre en temps réel | `filteredProducts` |

## Publier sur GitHub

```bash
cd tp-angular
git init
git add .
git commit -m "TP Angular 19 - Gestion de produits"
git branch -M main
git remote add origin https://github.com/<votre-compte>/<nom-du-depot>.git
git push -u origin main
```

(Créez d'abord un dépôt vide sur https://github.com/new, sans README.)

## Tests / build

```bash
cd inset-app
npm run build
npm test
```
