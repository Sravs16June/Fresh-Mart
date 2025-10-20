import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Home, Store, Package, ChefHat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { Badge } from '@/components/ui/badge';

const Navbar = () => {
  const location = useLocation();
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <Package className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              FreshMart
            </span>
          </Link>

          <div className="flex items-center gap-6">
            <Link to="/">
              <Button
                variant={isActive('/') ? 'default' : 'ghost'}
                size="sm"
                className="gap-2"
              >
                <Home className="h-4 w-4" />
                Home
              </Button>
            </Link>
            <Link to="/shop">
              <Button
                variant={isActive('/shop') ? 'default' : 'ghost'}
                size="sm"
                className="gap-2"
              >
                <Store className="h-4 w-4" />
                Shop
              </Button>
            </Link>
            <Link to="/recipes">
              <Button
                variant={isActive('/recipes') ? 'default' : 'ghost'}
                size="sm"
                className="gap-2"
              >
                <ChefHat className="h-4 w-4" />
                Recipes
              </Button>
            </Link>
            <Link to="/profile">
              <Button
                variant={isActive('/profile') ? 'default' : 'ghost'}
                size="sm"
                className="gap-2"
              >
                <User className="h-4 w-4" />
                Profile
              </Button>
            </Link>
            <Link to="/cart">
              <Button
                variant={isActive('/cart') ? 'cart' : 'ghost'}
                size="sm"
                className="gap-2 relative"
              >
                <ShoppingCart className="h-4 w-4" />
                Cart
                {totalItems > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center bg-secondary text-secondary-foreground">
                    {totalItems}
                  </Badge>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
