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
import carrotsImage from "@assets/stock_images/carrot.jpg";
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
import pastaimg1 from "@assets/stock_images/img1.jpeg";
import img2 from "@assets/stock_images/img2.webp";
import img3 from "@assets/stock_images/img3.webp";
import img4 from "@assets/stock_images/img4.jpg";
import img5 from "@assets/stock_images/img5.jpg";
import img6 from "@assets/stock_images/img6.webp";
import img7 from "@assets/stock_images/img7.avif";
import img8 from "@assets/stock_images/img8.jpg";
import img9 from "@assets/stock_images/img9.jpg";
import img10 from "@assets/stock_images/img10.webp";
import img11 from "@assets/stock_images/img11.jpg";
import img12 from "@assets/stock_images/img12.jpg";
import img13 from "@assets/stock_images/img13.webp";
import img14 from "@assets/stock_images/img14.jpeg";
import img15 from "@assets/stock_images/img15.png";
import img16 from "@assets/stock_images/img16.webp";
import img17 from "@assets/stock_images/img17.jpg";
import img18 from "@assets/stock_images/img18.jpeg";
import img19 from "@assets/stock_images/img19.webp";
import img20 from "@assets/stock_images/img20.jpg";
import img21 from "@assets/stock_images/img21.jpg";
import img22 from "@assets/stock_images/img22.jpg";
import img23 from "@assets/stock_images/img23.jpg";
import img24 from "@assets/stock_images/img24.webp";
import img25 from "@assets/stock_images/img25.jpg";
import img26 from "@assets/stock_images/img26.webp";
import img27 from "@assets/stock_images/img27.jpeg";
import img28 from "@assets/stock_images/img28.jpg";
import img29 from "@assets/stock_images/img29.webp";
import img30 from "@assets/stock_images/img30.jpeg";
import img31 from "@assets/stock_images/img31.png";
import img32 from "@assets/stock_images/img32.jpg";
import img33 from "@assets/stock_images/img33.jpg";
import img34 from "@assets/stock_images/img34.jpg";
import img35 from "@assets/stock_images/img35.jpg";
import img36 from "@assets/stock_images/img36.jpg";
import img37 from "@assets/stock_images/img37.jpg";
import img38 from "@assets/stock_images/img38.jpg";
import img39 from "@assets/stock_images/img39.jpg";
import img40 from "@assets/stock_images/img40.webp";
import img41 from "@assets/stock_images/img41.jpg";
import img42 from "@assets/stock_images/img42.jpg";
import img43 from "@assets/stock_images/img43.jpg";
import img44 from "@assets/stock_images/img44.jpg";
import img45 from "@assets/stock_images/img45.webp";
import img46 from "@assets/stock_images/img46.jpg";
import img47 from "@assets/stock_images/img47.jpg";
import img48 from "@assets/stock_images/img48.webp";
import img49 from "@assets/stock_images/img49.jpg";
import img50 from "@assets/stock_images/img50.jpg";
import img51 from "@assets/stock_images/img51.jpg";
import img52 from "@assets/stock_images/img52.jpg";
import img53 from "@assets/stock_images/img53.jpeg";
import img54 from "@assets/stock_images/img54.jpeg";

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
    { id: '29', name: 'Pasta Sauce (Jar)', price: 4.49, image: pastaimg1, category: 'Snacks' },
    { id: '30', name: 'Espresso Ground Coffee', price: 9.99, image: img2, category: 'Drinks' },
    { id: '31', name: 'Large Butter (Unsalted)', price: 6.29, image: img3, category: 'Snacks' },
    { id: '32', name: 'Chocolate Chip Cookies (Pack)', price: 5.49, image: img4, category: 'Snacks' },
    { id: '33', name: 'Sparkling Water (6 pack)', price: 4.29, image: img5, category: 'Drinks' },
    { id: '34', name: 'Olive Oil (500ml)', price: 11.99, image: img6, category: 'Pantry' },
    { id: '35', name: 'Multigrain Bread', price: 3.49, image: img7, category: 'Snacks' },
  { id: '36', name: 'Canned Tuna (Pack of 3)', price: 7.99, image: img8, category: 'Pantry' },
    { id: '37', name: 'Breakfast Cereal (Family Size)', price: 7.49, image: img9, category: 'Snacks' },
    { id: '38', name: 'Frozen Peas (1 lb)', price: 2.99, image: img10, category: 'Frozen' },
    { id: '39', name: 'Dish Soap (500ml)', price: 3.99, image: img11, category: 'Household' },
    { id: '40', name: 'Paper Towels (Roll)', price: 2.49, image: img12, category: 'Household' },
    { id: '41', name: 'Vanilla Ice Cream (1 pint)', price: 4.99, image: img13, category: 'Frozen' },
    { id: '42', name: 'Ground Beef (1 lb)', price: 8.99, image: img14, category: 'Meat' },
    { id: '43', name: 'Sliced Turkey (8 oz)', price: 5.99, image: img15, category: 'Meat' },
    { id: '44', name: 'Almond Milk (1L)', price: 3.99, image: img16, category: 'Dairy' },
    { id: '45', name: 'Cheese Slices (12 ct)', price: 4.99, image: img17, category: 'Dairy' },
    { id: '46', name: 'Bagels (6 pack)', price: 4.29, image: img18, category: 'Bakery' },
    { id: '47', name: 'Blueberry Muffins (2 pack)', price: 3.79, image: img19, category: 'Bakery' },
    { id: '48', name: 'Tomato Sauce (Can)', price: 1.99, image: img20, category: 'Pantry' },
    { id: '49', name: 'Peanut Butter (16 oz)', price: 5.49, image: img21, category: 'Pantry' },
    { id: '50', name: 'Honey (12 oz)', price: 6.99, image: img22, category: 'Pantry' },
    // Additional vegetables to expand the Vegetables section (IDs 51-62)
    { id: '51', name: 'Spinach (Fresh Bunch)', price: 2.99, image: img23, category: 'Vegetables' },
    { id: '52', name: 'Romaine Lettuce', price: 1.99, image: img24, category: 'Vegetables' },
    { id: '53', name: 'Cucumber (Each)', price: 0.99, image: img25, category: 'Vegetables' },
    { id: '54', name: 'Zucchini (1 lb)', price: 2.49, image: img26, category: 'Vegetables' },
    { id: '55', name: 'Eggplant (Each)', price: 2.79, image: img27, category: 'Vegetables' },
    { id: '56', name: 'Kale (Bunch)', price: 2.49, image: img28, category: 'Vegetables' },
    { id: '57', name: 'Celery (Bunch)', price: 1.89, image: img29, category: 'Vegetables' },
    { id: '58', name: 'Asparagus (1 lb)', price: 3.99, image: img30, category: 'Vegetables' },
    { id: '59', name: 'Cabbage (Green Head)', price: 2.29, image: img31, category: 'Vegetables' },
    { id: '60', name: 'Mushrooms (8 oz)', price: 2.99, image: img32, category: 'Vegetables' },
    { id: '61', name: 'Green Beans (1 lb)', price: 3.29, image: img33, category: 'Vegetables' },
    { id: '62', name: 'Sweet Corn (4 ears)', price: 3.49, image: img34, category: 'Vegetables' },
    // Extra products across various categories (IDs 63-82)
    { id: '63', name: 'Sourdough Loaf', price: 4.49, image: img35, category: 'Bakery' },
    { id: '64', name: 'Oat Milk (1L)', price: 3.79, image: img36, category: 'Dairy' },
    { id: '65', name: 'Quinoa (1 lb)', price: 6.29, image: img37, category: 'Pantry' },
    { id: '66', name: 'Iced Tea (6 pack)', price: 5.49, image: img38, category: 'Drinks' },
    { id: '67', name: 'Trail Mix (12 oz)', price: 7.49, image: img39, category: 'Snacks' },
    { id: '68', name: 'Pork Chops (1 lb)', price: 9.49, image: img40, category: 'Meat' },
    { id: '69', name: 'Frozen Pizza (Large)', price: 8.49, image: img41, category: 'Frozen' },
    { id: '70', name: 'Laundry Detergent (1 L)', price: 9.99, image: img42, category: 'Household' },
    { id: '71', name: 'Almond Butter (12 oz)', price: 8.99, image: img43, category: 'Pantry' },
    { id: '72', name: 'Toilet Paper (12 pack)', price: 14.99, image: img44, category: 'Household' },
    { id: '73', name: 'Fresh Mozzarella', price: 5.99, image: img45, category: 'Dairy' },
    { id: '74', name: 'Avocados (3 pack)', price: 4.99, image: img46, category: 'Fruits' },
    { id: '75', name: 'Organic Baby Carrots', price: 3.29, image: img47, category: 'Vegetables' },
    { id: '76', name: 'Protein Bars (Box of 6)', price: 9.49, image: img48, category: 'Snacks' },
    { id: '77', name: 'Canned Beans (4 pack)', price: 5.29, image:img49, category: 'Pantry' },
    { id: '78', name: 'Sparkling Lemonade (4 pack)', price: 4.99, image: img50, category: 'Drinks' },
    { id: '79', name: 'Bagged Spinach (5 oz)', price: 2.49, image: img51, category: 'Vegetables' },
    { id: '80', name: 'Cornflakes Cereal', price: 3.99, image: img52, category: 'Snacks' },
    { id: '81', name: 'Smoked Salmon (8 oz)', price: 12.99, image: img53, category: 'Meat' },
    { id: '82', name: 'Organic Granola (14 oz)', price: 6.99, image: img54, category: 'Pantry' },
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

  // categories shown on the home page. Expanded to cover more sections.
  const categories = [
    'Vegetables',
    'Fruits',
    'Drinks',
    'Snacks',
    'Pantry',
    'Dairy',
    'Bakery',
    'Meat',
    'Household',
    'Frozen',
  ];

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
            {categories.map((category) => {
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
