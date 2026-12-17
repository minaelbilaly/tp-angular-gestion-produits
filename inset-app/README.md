# 🛒 TP Angular 19 — Application de Gestion de Produits

## 📌 Description du projet
Ce TP réalise une application de gestion de produits avec Angular 19 en mode Standalone (sans NgModule), reliée à un backend REST.

## 🧰 Technologies utilisées
- Angular 19 (composants standalone, routage)
- Syntaxe de contrôle `@if` / `@for` / `@else`
- Bootstrap 5 et Bootstrap Icons
- Service injectable, HttpClient et RxJS
- Backend REST Node.js sans dépendance, port 8083, avec CORS

## 📂 Architecture du projet
```text
tp-angular/
├── inset-app/        # Frontend Angular 19 (port 4200)
│   └── src/app/
│       ├── components/  # home, products
│       ├── model/       # product.model.ts
│       ├── services/    # product.service.ts
│       └── app.routes.ts
└── backend-node/     # API REST (port 8083)
```

## 🚀 Lancer le projet
Dans un premier terminal :
```bash
cd backend-node
npm start
```
Dans un second terminal :
```bash
cd inset-app
npm install
npm start
```
L'application s'ouvre sur `http://localhost:4200` et l'API répond sur `http://localhost:8083/products`.

## 🛠️ Étapes du TP
### 1️⃣ Création du projet standalone
```bash
ng new inset-app --standalone --routing --style=css
npm install bootstrap bootstrap-icons
```

### 2️⃣ Bootstrap (`src/styles.css`)
```css
@import "bootstrap/dist/css/bootstrap.min.css";
@import "bootstrap-icons/font/bootstrap-icons.css";
```

### 3️⃣ Routage (`app.routes.ts`)
```ts
export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'products', component: ProductsComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
];
```

### 4️⃣ Affichage avec `@if` / `@for` / `@else`
```html
@if (filteredProducts.length) {
  @for (p of filteredProducts; track p.id) { <tr>...</tr> }
} @else {
  <div class="alert alert-info">Aucun produit trouvé.</div>
}
```

### 5️⃣ Service, HttpClient et Observables
```ts
@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private url = 'http://localhost:8083/products';
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.url);
  }
}
```

### 6️⃣ CORS (`backend-node/server.js`)
Le frontend (port 4200) et l'API (port 8083) n'ont pas la même origine. Le serveur ajoute donc les en-têtes CORS :
```js
res.setHeader('Access-Control-Allow-Origin', '*');
```

## 📸 Résultats et exercices
### Page d'accueil
La barre de navigation permet de passer de Home à Products.

![Page d'accueil](captures/01-accueil.png)

### Liste des produits
Les trois produits sont chargés depuis l'API.

![Liste des produits](captures/02-liste.png)

### Exercice 1 : formulaire d'ajout (POST)
Le formulaire utilise `ngModel`. Le produit Scanner est ajouté à la liste.

![Ajout du produit Scanner](captures/03-ajout.png)

### Exercice 2 : bascule de sélection (PUT)
Un clic sur le badge de Printer le fait passer de Non à Oui.

![Sélection de Printer](captures/04-selection.png)

### Exercice 3 : filtre dynamique
La saisie de « pr » ne garde que Printer.

![Filtre sur pr](captures/05-filtre.png)

### Cas `@else`
Si aucun produit ne correspond, un message s'affiche.

![Aucun produit trouvé](captures/06-else.png)

### Réponse de l'API
L'adresse `http://localhost:8083/products` renvoie du JSON, y compris le produit ajouté.

![JSON renvoyé par l'API](captures/07-api.png)

## ✅ Conclusion
Ce TP couvre les composants standalone, le routage, la syntaxe `@if` / `@for`, les services avec HttpClient et RxJS, les formulaires et la communication avec une API REST.

## 📌 Auteur
*Mina ELBILALY*
