import { ShoppingCart, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  cartItemCount?: number;
  onCartClick?: () => void;
  onSearch?: (query: string) => void;
}

export default function Header({ cartItemCount = 0, onCartClick, onSearch }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-[#232F3E] text-white">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-2">
          <ShoppingCart className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold">SmartCart AI</h1>
        </div>

        <div className="hidden flex-1 max-w-2xl md:flex">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search products..."
              className="w-full pl-10 bg-white text-foreground"
              onChange={(e) => onSearch?.(e.target.value)}
              data-testid="input-search"
            />
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="relative text-white hover:text-white"
          onClick={onCartClick}
          data-testid="button-cart"
        >
          <ShoppingCart className="h-5 w-5" />
          {cartItemCount > 0 && (
            <Badge
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary p-0 flex items-center justify-center text-xs"
              data-testid="badge-cart-count"
            >
              {cartItemCount}
            </Badge>
          )}
        </Button>
      </div>
    </header>
  );
}
