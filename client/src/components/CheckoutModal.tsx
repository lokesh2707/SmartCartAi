import { useState } from "react";
import { X, CreditCard, CheckCircle, Download, Smartphone, Banknote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { CartItem } from "./ShoppingCart";
import jsPDF from "jspdf";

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
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cod'>('card');
  const [orderId] = useState(`ORD-${Date.now()}`);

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
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text('SmartCart AI', 105, 20, { align: 'center' });
    
    doc.setFontSize(16);
    doc.text('Order Receipt', 105, 35, { align: 'center' });
    
    doc.setFontSize(10);
    doc.text(`Order ID: ${orderId}`, 20, 50);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 57);
    doc.text(`Payment Method: ${paymentMethod.toUpperCase()}`, 20, 64);
    
    doc.line(20, 70, 190, 70);
    
    doc.setFontSize(12);
    doc.text('Items:', 20, 80);
    
    let yPos = 90;
    items.forEach((item) => {
      doc.setFontSize(10);
      doc.text(`${item.name} x${item.quantity}`, 20, yPos);
      doc.text(`$${(item.price * item.quantity).toFixed(2)}`, 170, yPos, { align: 'right' });
      yPos += 7;
    });
    
    doc.line(20, yPos + 5, 190, yPos + 5);
    
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.08;
    
    doc.setFontSize(11);
    doc.text('Subtotal:', 20, yPos + 15);
    doc.text(`$${subtotal.toFixed(2)}`, 170, yPos + 15, { align: 'right' });
    
    doc.text('Tax (8%):', 20, yPos + 22);
    doc.text(`$${tax.toFixed(2)}`, 170, yPos + 22, { align: 'right' });
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Total:', 20, yPos + 32);
    doc.text(`$${total.toFixed(2)}`, 170, yPos + 32, { align: 'right' });
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Thank you for shopping with SmartCart AI!', 105, yPos + 50, { align: 'center' });
    
    doc.save(`SmartCart_Receipt_${orderId}.pdf`);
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

            <div className="mb-6">
              <Label className="mb-3 block">Payment Method</Label>
              <RadioGroup value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as 'card' | 'upi' | 'cod')} data-testid="payment-method-group">
                <div className="flex items-center space-x-2 p-3 border rounded-md hover-elevate" data-testid="payment-option-card">
                  <RadioGroupItem value="card" id="card" />
                  <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                    <CreditCard className="h-4 w-4" />
                    <span>Credit/Debit Card</span>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-md hover-elevate" data-testid="payment-option-upi">
                  <RadioGroupItem value="upi" id="upi" />
                  <Label htmlFor="upi" className="flex items-center gap-2 cursor-pointer flex-1">
                    <Smartphone className="h-4 w-4" />
                    <span>UPI Payment</span>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-md hover-elevate" data-testid="payment-option-cod">
                  <RadioGroupItem value="cod" id="cod" />
                  <Label htmlFor="cod" className="flex items-center gap-2 cursor-pointer flex-1">
                    <Banknote className="h-4 w-4" />
                    <span>Cash on Delivery</span>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {paymentMethod === 'card' && (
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
            )}

            {paymentMethod === 'upi' && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="upiId">UPI ID</Label>
                  <Input
                    id="upiId"
                    placeholder="yourname@upi"
                    data-testid="input-upi-id"
                  />
                </div>
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div className="bg-muted p-4 rounded-md">
                <p className="text-sm text-muted-foreground">
                  You will pay in cash when your order is delivered. Please keep the exact amount ready.
                </p>
              </div>
            )}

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
                  {paymentMethod === 'card' && <CreditCard className="h-4 w-4 mr-2" />}
                  {paymentMethod === 'upi' && <Smartphone className="h-4 w-4 mr-2" />}
                  {paymentMethod === 'cod' && <Banknote className="h-4 w-4 mr-2" />}
                  {paymentMethod === 'cod' ? 'Place Order' : `Pay $${total.toFixed(2)}`}
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
