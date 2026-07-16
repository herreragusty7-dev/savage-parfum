import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { useState } from 'react';
import NotFound from '@/pages/not-found';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartSidebar } from '@/components/CartSidebar';
import { SearchModal } from '@/components/SearchModal';

import Home from '@/pages/Home';
import Catalog from '@/pages/Catalog';
import ProductDetail from '@/pages/ProductDetail';
import Collection from '@/pages/Collection';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/perfumes" component={Catalog} />
      <Route path="/producto/:id" component={ProductDetail} />
      <Route path="/coleccion/:slug" component={Collection} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppLayout() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col selection:bg-accent selection:text-white">
      <Header onOpenSearch={() => setIsSearchOpen(true)} />
      <CartSidebar />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <main className="flex-1">
        <Router />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <WishlistProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <AppLayout />
          </WouterRouter>
        </WishlistProvider>
      </CartProvider>
    </QueryClientProvider>
  );
}

export default App;
