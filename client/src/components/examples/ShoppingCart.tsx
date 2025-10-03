import { useState } from 'react';
import ShoppingCart, { type CartItem } from '../ShoppingCart';
import milkImage from '@assets/generated_images/Milk_carton_product_image_ea5c0cf2.png';
import applesImage from '@assets/generated_images/Fresh_apples_product_image_1fb00f0f.png';

export default function ShoppingCartExample() {
  const [items] = useState<CartItem[]>([
    { id: '1', name: 'Fresh Organic Milk', price: 4.99, quantity: 2, image: milkImage },
    { id: '2', name: 'Red Apples', price: 3.49, quantity: 1, image: applesImage },
  ]);

  return (
    <ShoppingCart 
      items={items}
      isOpen={true}
      onClose={() => console.log('Close cart')}
      onUpdateQuantity={(id, quantity) => console.log('Update quantity:', id, quantity)}
      onCheckout={() => console.log('Checkout clicked')}
    />
  );
}
