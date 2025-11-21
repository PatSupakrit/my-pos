"use client";

import { useState, useEffect } from "react";
import {
  X,
  Banknote,
  QrCode,
  CreditCard,
  Check,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  onConfirm: (method: string, cashReceived?: number, change?: number) => void;
}

export default function PaymentModal({
  isOpen,
  onClose,
  total,
  onConfirm,
}: PaymentModalProps) {
  const [method, setMethod] = useState("cash");
  const [cashReceived, setCashReceived] = useState("");
  const [change, setChange] = useState(0);

  // Reset state when opening
  useEffect(() => {
    if (isOpen) {
      setMethod("cash");
      setCashReceived("");
      setChange(0);
    }
  }, [isOpen]);

  // Calculate change
  useEffect(() => {
    const cash = parseFloat(cashReceived);
    if (!isNaN(cash) && cash >= total) {
      setChange(cash - total);
    } else {
      setChange(0);
    }
  }, [cashReceived, total]);

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (method === "cash") {
      const cash = parseFloat(cashReceived);
      if (isNaN(cash) || cash < total) {
        alert("Insufficient cash received");
        return;
      }
      onConfirm("cash", cash, change);
    } else {
      onConfirm(method);
    }
  };

  const quickCashAmounts = [100, 500, 1000];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <Card className="w-full max-w-md overflow-hidden shadow-2xl border-primary/20 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-6 bg-muted/30 border-b flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Payment</h2>
            <p className="text-sm text-muted-foreground">
              Select payment method
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="rounded-full hover:bg-destructive/10 hover:text-destructive"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Total Display */}
          <div className="text-center space-y-1 py-4 bg-primary/5 rounded-xl border border-primary/10">
            <p className="text-sm text-muted-foreground font-medium">
              Total Amount
            </p>
            <p className="text-4xl font-bold text-primary">
              ฿{total.toFixed(2)}
            </p>
          </div>

          {/* Payment Methods */}
          <Tabs
            defaultValue="cash"
            value={method}
            onValueChange={setMethod}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="cash" className="gap-2">
                <Banknote className="w-4 h-4" /> Cash
              </TabsTrigger>
              <TabsTrigger value="qr" className="gap-2">
                <QrCode className="w-4 h-4" /> QR Code
              </TabsTrigger>
              <TabsTrigger value="card" className="gap-2">
                <CreditCard className="w-4 h-4" /> Card
              </TabsTrigger>
            </TabsList>

            {/* Cash Payment */}
            <TabsContent value="cash" className="space-y-4 mt-0">
              <div className="space-y-2">
                <label className="text-sm font-medium">Cash Received</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">
                    ฿
                  </span>
                  <Input
                    type="number"
                    placeholder="0.00"
                    className="pl-8 text-lg font-bold h-12"
                    value={cashReceived}
                    onChange={(e) => setCashReceived(e.target.value)}
                    autoFocus
                  />
                </div>
              </div>

              {/* Quick Cash Buttons */}
              <div className="grid grid-cols-4 gap-2">
                <Button
                  variant="outline"
                  className="text-xs"
                  onClick={() => setCashReceived(total.toString())}
                >
                  Exact
                </Button>
                {quickCashAmounts.map((amount) => (
                  <Button
                    key={amount}
                    variant="outline"
                    className="text-xs"
                    onClick={() => setCashReceived(amount.toString())}
                  >
                    ฿{amount}
                  </Button>
                ))}
              </div>

              {/* Change Display */}
              <div className="flex justify-between items-center p-4 bg-muted rounded-lg border">
                <span className="font-medium">Change</span>
                <span
                  className={`text-xl font-bold ${
                    change > 0 ? "text-green-600" : "text-muted-foreground"
                  }`}
                >
                  ฿{change.toFixed(2)}
                </span>
              </div>
            </TabsContent>

            {/* QR Payment */}
            <TabsContent value="qr" className="mt-0">
              <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-xl bg-muted/30">
                <div className="w-48 h-48 bg-white p-2 rounded-lg shadow-sm mb-4">
                  {/* Placeholder QR */}
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=PAYMENT-${total}`}
                    alt="Payment QR Code"
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  Scan to pay ฿{total.toFixed(2)}
                </p>
              </div>
            </TabsContent>

            {/* Card Payment */}
            <TabsContent value="card" className="mt-0">
              <div className="flex flex-col items-center justify-center p-8 border rounded-xl bg-muted/30 space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
                  <CreditCard className="w-8 h-8 text-primary" />
                </div>
                <div className="text-center">
                  <p className="font-medium">Waiting for card terminal...</p>
                  <p className="text-sm text-muted-foreground">
                    Please insert or swipe card
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer */}
        <div className="p-6 bg-muted/30 border-t flex gap-3">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button
            className="flex-1 bg-green-600 hover:bg-green-700 text-white hover-glow"
            onClick={handleConfirm}
            disabled={
              method === "cash" &&
              (parseFloat(cashReceived) < total ||
                isNaN(parseFloat(cashReceived)))
            }
          >
            Confirm Payment <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
