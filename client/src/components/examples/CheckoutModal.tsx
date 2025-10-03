import CheckoutModal from '../CheckoutModal';
import milkImage from '@assets/generated_images/Milk_carton_product_image_ea5c0cf2.png';
import applesImage from '@assets/generated_images/Fresh_apples_product_image_1fb00f0f.png';

export default function CheckoutModalExample() {
  const items = [
    { id: '1', name: 'Fresh Organic Milk', price: 4.99, quantity: 2, image: milkImage },
    { id: '2', name: 'Red Apples', price: 3.49, quantity: 1, image: applesImage },
  ];

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal * 1.08;

  return (
    <CheckoutModal 
      isOpen={true}
      items={items}
      total={total}
      onClose={() => console.log('Close checkout')}
      onPaymentComplete={() => console.log('Payment complete')}
    />
  );
}
