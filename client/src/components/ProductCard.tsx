import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden hover-elevate" data-testid={`card-product-${product.id}`}>
      <CardContent className="p-0">
        <div className="aspect-square relative overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-3 p-4">
        <div className="w-full">
          <h3 className="font-medium text-sm line-clamp-2 text-foreground mb-1" data-testid={`text-product-name-${product.id}`}>
            {product.name}
          </h3>
          {product.category && (
            <p className="text-xs text-muted-foreground">{product.category}</p>
          )}
        </div>
        <div className="flex items-center justify-between w-full gap-2">
          <p className="text-lg font-bold text-primary" data-testid={`text-price-${product.id}`}>
            ${product.price.toFixed(2)}
          </p>
          <Button
            size="sm"
            onClick={() => onAddToCart?.(product)}
            data-testid={`button-add-to-cart-${product.id}`}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
