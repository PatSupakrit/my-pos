"use client";

import { CartItem } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Minus,
  Plus,
  Trash2,
  Receipt,
  User,
  Percent,
  CreditCard,
} from "lucide-react";

interface CurrentBillProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onCheckout: () => void;
  discount: number;
  onDiscountChange: (discount: number) => void;
}

export default function CurrentBill({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  discount,
  onDiscountChange,
}: CurrentBillProps) {
  // Calculate totals
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const tax = subtotal * 0.07; // 7% tax
  const discountAmount = subtotal * (discount / 100);
  const total = subtotal + tax - discountAmount;

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Receipt className="w-5 h-5" />
          Current Bill
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col overflow-hidden h-full">
        {/* Cart Items - Scrollable */}
        <div className="flex-1 overflow-y-auto mb-4 space-y-2 min-h-0">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
              <Receipt className="w-16 h-16 mb-3 opacity-30" />
              <p className="text-lg">No items in cart</p>
              <p className="text-sm">Add products to get started</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.product.id}
                className="bg-muted/50 rounded-lg p-3 flex items-center gap-2 hover:bg-muted transition-all duration-200 animate-scale-in"
              >
                {/* Product Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold truncate text-sm">
                    {item.product.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    ฿{item.product.price} each
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-1">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() =>
                      onUpdateQuantity(item.product.id, item.quantity - 1)
                    }
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="w-6 text-center font-semibold text-sm">
                    {item.quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() =>
                      onUpdateQuantity(item.product.id, item.quantity + 1)
                    }
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>

                {/* Item Total */}
                <div className="text-right min-w-[60px]">
                  <p className="font-bold text-primary text-sm">
                    ฿{(item.product.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                {/* Remove Button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={() => onRemoveItem(item.product.id)}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            ))
          )}
        </div>

        {/* Totals */}
        <div className="space-y-2 mb-4">
          <Separator />
          <div className="space-y-1 pt-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal:</span>
              <span className="font-semibold">฿{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax (7%):</span>
              <span className="font-semibold">฿{tax.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Discount ({discount}%):</span>
                <span className="font-semibold">
                  -฿{discountAmount.toFixed(2)}
                </span>
              </div>
            )}
          </div>
          <Separator />
          <div className="flex justify-between text-base font-bold pt-1">
            <span>Total:</span>
            <span className="text-primary">฿{total.toFixed(2)}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const discountValue = prompt(
                  "Enter discount percentage (0-100):"
                );
                if (discountValue !== null) {
                  const value = parseFloat(discountValue);
                  if (!isNaN(value) && value >= 0 && value <= 100) {
                    onDiscountChange(value);
                  }
                }
              }}
            >
              <Percent className="w-3 h-3 mr-1" />
              <span className="text-xs">Discount</span>
            </Button>
            <Button variant="outline" size="sm">
              <User className="w-3 h-3 mr-1" />
              <span className="text-xs">Customer</span>
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm">
              <Receipt className="w-3 h-3 mr-1" />
              <span className="text-xs">Hold Bill</span>
            </Button>
            <Button
              onClick={onCheckout}
              disabled={cart.length === 0}
              size="sm"
              className="bg-green-600 hover:bg-green-700 text-white hover-glow"
            >
              <CreditCard className="w-3 h-3 mr-1" />
              <span className="text-xs">Payment</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
