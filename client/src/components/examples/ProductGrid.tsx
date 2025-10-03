import ProductGrid from '../ProductGrid';
import milkImage from '@assets/generated_images/Milk_carton_product_image_ea5c0cf2.png';
import applesImage from '@assets/generated_images/Fresh_apples_product_image_1fb00f0f.png';
import breadImage from '@assets/generated_images/Bread_loaf_product_image_d7680157.png';
import juiceImage from '@assets/generated_images/Orange_juice_product_image_c397bbd1.png';

export default function ProductGridExample() {
  const products = [
    { id: '1', name: 'Fresh Organic Milk', price: 4.99, image: milkImage, category: 'Dairy' },
    { id: '2', name: 'Red Apples', price: 3.49, image: applesImage, category: 'Fruits' },
    { id: '3', name: 'Whole Grain Bread', price: 2.99, image: breadImage, category: 'Bakery' },
    { id: '4', name: 'Orange Juice', price: 5.99, image: juiceImage, category: 'Beverages' },
  ];

  return (
    <div className="p-4">
      <ProductGrid 
        products={products}
        onAddToCart={(product) => console.log('Added to cart:', product.name)}
      />
    </div>
  );
}
