"use client";

import { Product } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  return (
    <Card
      onClick={() => onAddToCart(product)}
      className="cursor-pointer hover-glow ripple stagger-item group relative overflow-hidden"
    >
      <CardContent className="p-6 flex flex-col items-center gap-3">
        {/* Product Image/Emoji */}
        <div className="w-20 h-20 flex items-center justify-center text-5xl group-hover:scale-110 transition-transform duration-300">
          {product.image || "📦"}
        </div>

        {/* Product Name */}
        <h3 className="font-semibold text-foreground text-center group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        {/* Product Price */}
        <div className="flex items-center gap-1">
          <span className="text-xl font-bold text-primary">
            ฿{product.price}
          </span>
        </div>

        {/* Category Badge */}
        {product.category && (
          <Badge variant="secondary" className="text-xs">
            {product.category.name}
          </Badge>
        )}

        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </CardContent>
    </Card>
  );
}
