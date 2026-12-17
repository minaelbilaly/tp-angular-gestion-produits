import { Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../services/product.service';
import { Product } from '../model/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  products: Product[] | undefined;
  keyword: string = '';                       // Exercice 3 : filtre
  newProduct: Product = this.emptyProduct();  // Exercice 1 : formulaire
  errorMessage: string = '';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.getProducts();
  }

  private emptyProduct(): Product {
    return { name: '', price: 0, selected: false };
  }

  getProducts() {
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.errorMessage = '';
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits :', err);
        this.errorMessage =
          'Impossible de joindre le backend (http://localhost:8083). Est-il démarré ?';
      }
    });
  }

  handleDelete(p: Product) {
    let conf = confirm('Voulez-vous vraiment supprimer ' + p.name + ' ?');
    if (conf) {
      this.productService.deleteProduct(p).subscribe({
        next: () => {
          this.getProducts(); // Rechargement de la liste après suppression HTTP
        },
        error: (err) => {
          console.error('Erreur de suppression :', err);
        }
      });
    }
  }

  // Exercice 1
  handleAdd() {
    if (!this.newProduct.name.trim() || this.newProduct.price < 0) return;
    this.productService.saveProduct(this.newProduct).subscribe({
      next: () => {
        this.newProduct = this.emptyProduct();
        this.getProducts();
      },
      error: (err) => console.error("Erreur d'ajout :", err)
    });
  }

  // Exercice 2
  handleToggle(p: Product) {
    this.productService.setSelected(p).subscribe({
      next: (updated) => {
        p.selected = updated.selected; // mise à jour locale
      },
      error: (err) => console.error('Erreur de mise à jour :', err)
    });
  }

  // Exercice 3
  get filteredProducts(): Product[] {
    const k = this.keyword.trim().toLowerCase();
    return (this.products ?? []).filter((p) => p.name.toLowerCase().includes(k));
  }
}
