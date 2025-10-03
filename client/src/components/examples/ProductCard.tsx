import ProductCard from '../ProductCard';
import milkImage from '@assets/generated_images/Milk_carton_product_image_ea5c0cf2.png';

export default function ProductCardExample() {
  const product = {
    id: '1',
    name: 'Fresh Organic Milk',
    price: 4.99,
    image: milkImage,
    category: 'Dairy'
  };

  return (
    <div className="w-64">
      <ProductCard 
        product={product}
        onAddToCart={(product) => console.log('Added to cart:', product.name)}
      />
    </div>
  );
}
