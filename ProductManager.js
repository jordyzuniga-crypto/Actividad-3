const fs = require('fs');

class ProductManager {
    constructor(path) {
        this.path = path;
        if (!fs.existsSync(this.path)) {
            fs.writeFileSync(this.path, JSON.stringify([], null, 2));
        }
    }

    
    async getProducts() {
        const data = fs.readFileSync(this.path, 'utf-8');
        return JSON.parse(data);
    }
    
    deleteProductById(id) {
        let products = JSON.parse(fs.readFileSync(this.path, 'utf-8'));
        
        const exists = products.some(p => p.id === id);
        if (!exists) {
            return console.error("Not found");
        }

        
        const filteredProducts = products.filter(p => p.id !== id);
        
        
        fs.writeFileSync(this.path, JSON.stringify(filteredProducts, null, 2));
        console.log(`Producto ${id} eliminado.`);
    }

    
    updateProductById(id, updatedData) {
        let products = JSON.parse(fs.readFileSync(this.path, 'utf-8'));
        
        const index = products.findIndex(p => p.id === id);

        if (index === -1) {
            console.error("Not found");
            return {}; 
            
        }
        products[index] = { ...products[index], ...updatedData, id };

        fs.writeFileSync(this.path, JSON.stringify(products, null, 2));
        console.log(`Producto ${id} actualizado con éxito.`);
        return products[index];
    }
}


const manager = new ProductManager('./productos.json');

const test = async () => {
    console.log("--- Iniciando pruebas de ProductManager ---");

    const productosIniciales = [
        { id: 1, title: "Procesador Ryzen", price: 250000 },
        { id: 2, title: "Memoria RAM", price: 45000 }
    ];
    
    fs.writeFileSync('./productos.json', JSON.stringify(productosIniciales, null, 2));
    console.log("Productos iniciales cargados.");

    manager.updateProductById(1, { price: 2026 });

    manager.deleteProductById(2);
};

test();