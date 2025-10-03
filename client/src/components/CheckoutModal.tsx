import { useState } from "react";
import { X, CreditCard, CheckCircle, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import type { CartItem } from "./ShoppingCart";

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  total: number;
  onClose?: () => void;
  onPaymentComplete?: () => void;
}

export default function CheckoutModal({
  isOpen,
  items,
  total,
  onClose,
  onPaymentComplete,
}: CheckoutModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  if (!isOpen) return null;

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
      onPaymentComplete?.();
    }, 2000);
  };

  const handleDownloadReceipt = () => {
    console.log('Downloading receipt...');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} data-testid="checkout-overlay" />
      <div className="relative bg-background rounded-md shadow-xl max-w-lg w-full max-h-[90vh] overflow-auto" data-testid="checkout-modal">
        <div className="sticky top-0 bg-background border-b p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Checkout</h2>
          <Button variant="ghost" size="icon" onClick={onClose} data-testid="button-close-checkout">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {isComplete ? (
          <div className="p-8 text-center">
            <div className="mb-6">
              <CheckCircle className="h-20 w-20 text-[#067D62] mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Payment Successful!</h3>
              <p className="text-muted-foreground">Your order has been placed successfully</p>
            </div>
            <div className="bg-muted rounded-md p-4 mb-6 text-left">
              <h4 className="font-semibold mb-3">Order Summary</h4>
              <div className="space-y-2 text-sm">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span>{item.name} x{item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <Separator className="my-2" />
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
            <Button onClick={handleDownloadReceipt} className="w-full" data-testid="button-download-receipt">
              <Download className="h-4 w-4 mr-2" />
              Download Receipt (PDF)
            </Button>
          </div>
        ) : (
          <div className="p-6">
            <div className="mb-6">
              <h3 className="font-semibold mb-4">Order Summary</h3>
              <div className="bg-muted rounded-md p-4 space-y-2 text-sm">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span>{item.name} x{item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <Separator className="my-2" />
                <div className="flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span className="text-primary" data-testid="text-checkout-total">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="cardNumber">Card Number</Label>
                <Input
                  id="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  data-testid="input-card-number"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input
                    id="expiry"
                    placeholder="MM/YY"
                    data-testid="input-expiry"
                  />
                </div>
                <div>
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    placeholder="123"
                    data-testid="input-cvv"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="name">Cardholder Name</Label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  data-testid="input-cardholder-name"
                />
              </div>
            </div>

            <Button
              className="w-full mt-6"
              size="lg"
              onClick={handlePay}
              disabled={isProcessing}
              data-testid="button-pay"
            >
              {isProcessing ? (
                <>Processing...</>
              ) : (
                <>
                  <CreditCard className="h-4 w-4 mr-2" />
                  Pay ${total.toFixed(2)}
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
