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
import cheeseImage from "@assets/stock_images/cheese_block_product_eff7f365.jpg";
import eggsImage from "@assets/stock_images/eggs_carton_product__da974a0b.jpg";
import bananasImage from "@assets/stock_images/bananas_bunch_produc_1b83c6c1.jpg";
import yogurtImage from "@assets/stock_images/yogurt_container_pro_2b167409.jpg";
import riceImage from "@assets/stock_images/white_rice_bag_produ_f321ac93.jpg";
import cerealImage from "@assets/stock_images/cereal_box_product_p_126f53f3.jpg";
import tomatoesImage from "@assets/stock_images/tomatoes_fresh_produ_d3b8b196.jpg";
import chickenImage from "@assets/stock_images/chicken_breast_meat__b7ddf9d8.jpg";
import butterImage from "@assets/stock_images/butter_stick_product_d9d58265.jpg";
import potatoesImage from "@assets/stock_images/potato_bag_product_p_ced5dc98.jpg";
import carrotsImage from "@assets/stock_images/carrots_fresh_produc_5937dd21.jpg";
import bellPeppersImage from "@assets/stock_images/bell_peppers_product_0c2cd479.jpg";
import broccoliImage from "@assets/stock_images/broccoli_fresh_produ_8e5e9d30.jpg";
import orangesImage from "@assets/stock_images/oranges_fruit_produc_d284d889.jpg";
import strawberriesImage from "@assets/stock_images/strawberries_fresh_p_98d37015.jpg";
import grapesImage from "@assets/stock_images/grapes_bunch_product_062ab575.jpg";
import waterImage from "@assets/stock_images/water_bottle_product_110aa34e.jpg";
import sodaImage from "@assets/stock_images/soda_can_product_pho_3a2333fd.jpg";
import chipsImage from "@assets/stock_images/chips_bag_snack_prod_b6d9ac2d.jpg";
import cookiesImage from "@assets/stock_images/cookies_package_prod_248913b6.jpg";
import granolaImage from "@assets/stock_images/granola_bar_product__4f489df3.jpg";

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const allProducts: Product[] = [
    { id: '1', name: 'Fresh Organic Milk', price: 4.99, image: milkImage, category: 'Drinks' },
    { id: '2', name: 'Red Apples (1 lb)', price: 3.49, image: applesImage, category: 'Fruits' },
    { id: '3', name: 'Whole Grain Bread', price: 2.99, image: breadImage, category: 'Snacks' },
    { id: '4', name: 'Fresh Orange Juice', price: 5.99, image: juiceImage, category: 'Drinks' },
    { id: '5', name: 'Premium Coffee Beans', price: 12.99, image: coffeeImage, category: 'Drinks' },
    { id: '6', name: 'Italian Pasta', price: 3.99, image: pastaImage, category: 'Snacks' },
    { id: '7', name: 'Cheddar Cheese Block', price: 6.49, image: cheeseImage, category: 'Snacks' },
    { id: '8', name: 'Fresh Eggs (Dozen)', price: 4.29, image: eggsImage, category: 'Snacks' },
    { id: '9', name: 'Bananas (Bunch)', price: 2.79, image: bananasImage, category: 'Fruits' },
    { id: '10', name: 'Greek Yogurt', price: 5.49, image: yogurtImage, category: 'Snacks' },
    { id: '11', name: 'White Rice (5 lb)', price: 8.99, image: riceImage, category: 'Snacks' },
    { id: '12', name: 'Breakfast Cereal', price: 4.79, image: cerealImage, category: 'Snacks' },
    { id: '13', name: 'Fresh Tomatoes (1 lb)', price: 3.29, image: tomatoesImage, category: 'Vegetables' },
    { id: '14', name: 'Chicken Breast (1 lb)', price: 7.99, image: chickenImage, category: 'Snacks' },
    { id: '15', name: 'Butter (Salted)', price: 5.29, image: butterImage, category: 'Snacks' },
    { id: '16', name: 'Potatoes (5 lb)', price: 4.99, image: potatoesImage, category: 'Vegetables' },
    { id: '17', name: 'Fresh Carrots (1 lb)', price: 2.49, image: carrotsImage, category: 'Vegetables' },
    { id: '18', name: 'Bell Peppers (3 pack)', price: 4.99, image: bellPeppersImage, category: 'Vegetables' },
    { id: '19', name: 'Fresh Broccoli', price: 3.79, image: broccoliImage, category: 'Vegetables' },
    { id: '20', name: 'Oranges (1 lb)', price: 3.99, image: orangesImage, category: 'Fruits' },
    { id: '21', name: 'Fresh Strawberries', price: 5.49, image: strawberriesImage, category: 'Fruits' },
    { id: '22', name: 'Grapes (1 lb)', price: 4.29, image: grapesImage, category: 'Fruits' },
    { id: '23', name: 'Bottled Water (6 pack)', price: 3.99, image: waterImage, category: 'Drinks' },
    { id: '24', name: 'Soda Can (12 pack)', price: 6.99, image: sodaImage, category: 'Drinks' },
    { id: '25', name: 'Potato Chips', price: 3.49, image: chipsImage, category: 'Snacks' },
    { id: '26', name: 'Chocolate Cookies', price: 4.99, image: cookiesImage, category: 'Snacks' },
    { id: '27', name: 'Granola Bars (6 pack)', price: 5.79, image: granolaImage, category: 'Snacks' },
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
        {searchQuery ? (
          <>
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-2">Search Results for "{searchQuery}"</h2>
              <p className="text-muted-foreground">{filteredProducts.length} products found</p>
            </div>
            <ProductGrid products={filteredProducts} onAddToCart={handleAddToCart} />
          </>
        ) : (
          <div className="space-y-12">
            {['Vegetables', 'Fruits', 'Drinks', 'Snacks'].map((category) => {
              const categoryProducts = allProducts.filter(p => p.category === category);
              if (categoryProducts.length === 0) return null;
              
              return (
                <div key={category}>
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold mb-2">{category}</h2>
                    <p className="text-muted-foreground">{categoryProducts.length} items</p>
                  </div>
                  <ProductGrid products={categoryProducts} onAddToCart={handleAddToCart} />
                </div>
              );
            })}
          </div>
        )}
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
