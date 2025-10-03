import { useState } from "react";
import Header from "@/components/Header";
import UploadZone from "@/components/UploadZone";
import ProductGrid from "@/components/ProductGrid";
import ShoppingCart, { type CartItem } from "@/components/ShoppingCart";
import CheckoutModal from "@/components/CheckoutModal";
import type { Product } from "@/components/ProductCard";

import milkImage from "@assets/generated_images/Milk_carton_product_image_ea5c0cf2.png";
import applesImage from "@assets/generated_images/Fresh_apples_product_image_1fb00f0f.png";
import breadImage from "@assets/generated_images/Bread_loaf_product_image_d7680157.png";
import juiceImage from "@assets/generated_images/Orange_juice_product_image_c397bbd1.png";
import coffeeImage from "@assets/generated_images/Coffee_beans_product_image_9eca06c3.png";
import pastaImage from "@assets/generated_images/Pasta_package_product_image_563b776c.png";

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const allProducts: Product[] = [
    { id: '1', name: 'Fresh Organic Milk', price: 4.99, image: milkImage, category: 'Dairy' },
    { id: '2', name: 'Red Apples (1 lb)', price: 3.49, image: applesImage, category: 'Fruits' },
    { id: '3', name: 'Whole Grain Bread', price: 2.99, image: breadImage, category: 'Bakery' },
    { id: '4', name: 'Fresh Orange Juice', price: 5.99, image: juiceImage, category: 'Beverages' },
    { id: '5', name: 'Premium Coffee Beans', price: 12.99, image: coffeeImage, category: 'Beverages' },
    { id: '6', name: 'Italian Pasta', price: 3.99, image: pastaImage, category: 'Pantry' },
  ];

  const filteredProducts = searchQuery
    ? allProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : allProducts;

  const handleUpload = (file: File) => {
    setIsProcessing(true);
    console.log('Processing file:', file.name);
    
    setTimeout(() => {
      const matchedProducts = [
        { ...allProducts[0], quantity: 2 },
        { ...allProducts[1], quantity: 3 },
        { ...allProducts[2], quantity: 1 },
      ];
      
      setCartItems(matchedProducts.map(p => ({
        id: p.id,
        name: p.name,
        price: p.price,
        quantity: p.quantity,
        image: p.image,
      })));
      
      setIsProcessing(false);
      setIsCartOpen(true);
    }, 2000);
  };

  const handleAddToCart = (product: Product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
      }]);
    }
    
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity === 0) {
      setCartItems(cartItems.filter(item => item.id !== id));
    } else {
      setCartItems(cartItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handlePaymentComplete = () => {
    setTimeout(() => {
      setCartItems([]);
      setIsCheckoutOpen(false);
    }, 3000);
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal * 1.08;

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartItemCount={cartItemCount}
        onCartClick={() => setIsCartOpen(true)}
        onSearch={setSearchQuery}
      />

      <UploadZone onUpload={handleUpload} isProcessing={isProcessing} />

      <section className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'Featured Products'}
          </h2>
          <p className="text-muted-foreground">
            {searchQuery ? `${filteredProducts.length} products found` : 'Browse our selection of quality products'}
          </p>
        </div>

        <ProductGrid products={filteredProducts} onAddToCart={handleAddToCart} />
      </section>

      <ShoppingCart
        items={cartItems}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cartItems}
        total={total}
        onClose={() => setIsCheckoutOpen(false)}
        onPaymentComplete={handlePaymentComplete}
      />
    </div>
  );
}
