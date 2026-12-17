package ma.inset.products;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin("*")
public class ProductRestController {
    private final ProductRepository repo;

    public ProductRestController(ProductRepository repo) { this.repo = repo; }

    @GetMapping("/products")
    public List<Product> all() { return repo.findAll(); }

    @PostMapping("/products")
    public Product save(@RequestBody Product p) { p.setId(null); return repo.save(p); }

    @PutMapping("/products/{id}")
    public Product update(@PathVariable Long id, @RequestBody Product p) {
        p.setId(id);
        return repo.save(p);
    }

    @DeleteMapping("/products/{id}")
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
