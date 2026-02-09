/* =====================================
   SHOPNIX CONFIGURATION FILE
   All dynamic content controlled here
   ===================================== */

const ShopnixConfig = {
  // Site Identity
  siteName: "Shopnix",
  logoText: "Shopnix",
  logoPath: "assets/images/logo.svg",
  favicon: "assets/icons/favicon.ico",
  
  // Currency
  currency: "USD",
  currencySymbol: "$",
  
  // Theme Settings
  defaultTheme: "light", // "light" or "dark"
  enableThemeToggle: true,
  
  // Header Configuration
  header: {
    categories: ["Electronics", "Fashion", "Home & Garden", "Beauty", "Sports", "Books", "Toys", "Art & Collectibles"],
    showSearch: true,
    showWishlist: true,
    showCart: true
  },
  
  // Hero Section
  hero: {
    headline: "Discover Artisanal Excellence",
    subheadline: "Handcrafted products from independent creators worldwide",
    ctaText: "Explore Collections",
    ctaLink: "#categories",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  },
  
  // Featured Categories
  featuredCategories: [
    {
      id: 1,
      name: "Handmade Jewelry",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      productCount: 234
    },
    {
      id: 2,
      name: "Home Decor",
      image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      productCount: 189
    },
    {
      id: 3,
      name: "Art & Prints",
      image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      productCount: 156
    },
    {
      id: 4,
      name: "Sustainable Fashion",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      productCount: 312
    }
  ],
  
  // Products Data
  products: [
    {
      id: 1,
      name: "Ceramic Stoneware Bowl Set",
      price: 89.99,
      originalPrice: 129.99,
      rating: 4.8,
      reviewCount: 142,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Home & Garden",
      isFeatured: true,
      isNew: true
    },
    {
      id: 2,
      name: "Minimalist Leather Watch",
      price: 249.99,
      originalPrice: 299.99,
      rating: 4.9,
      reviewCount: 89,
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Fashion",
      isFeatured: true,
      isNew: false
    },
    {
      id: 3,
      name: "Wireless Noise-Canceling Headphones",
      price: 329.99,
      originalPrice: 399.99,
      rating: 4.7,
      reviewCount: 256,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Electronics",
      isFeatured: true,
      isNew: true
    },
    {
      id: 4,
      name: "Organic Cotton T-Shirt",
      price: 34.99,
      originalPrice: 49.99,
      rating: 4.6,
      reviewCount: 312,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Fashion",
      isFeatured: true,
      isNew: false
    },
    {
      id: 5,
      name: "Handcrafted Wooden Desk",
      price: 599.99,
      originalPrice: 799.99,
      rating: 4.9,
      reviewCount: 67,
      image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Home & Garden",
      isFeatured: true,
      isNew: true
    },
    {
      id: 6,
      name: "Smart Home Assistant",
      price: 129.99,
      originalPrice: 159.99,
      rating: 4.5,
      reviewCount: 189,
      image: "https://images.unsplash.com/photo-1558089687-f282ffcbc0d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Electronics",
      isFeatured: true,
      isNew: false
    }
  ],
  
  // Footer Configuration
  footer: {
    description: "Shopnix connects you with unique, handcrafted products from independent creators around the world.",
    links: [
      { text: "About Us", url: "#" },
      { text: "Contact", url: "#" },
      { text: "Careers", url: "#" },
      { text: "Blog", url: "#" }
    ],
    social: [
      { platform: "instagram", url: "#" },
      { platform: "twitter", url: "#" },
      { platform: "facebook", url: "#" },
      { platform: "pinterest", url: "#" }
    ],
    // Add these missing properties
    shopLinks: [
      { text: "Help Center", url: "#" },
      { text: "Shipping Info", url: "#" },
      { text: "Returns & Exchanges", url: "#" },
      { text: "Size Guide", url: "#" }
    ],
    companyLinks: [
      { text: "About Us", url: "#" },
      { text: "Our Story", url: "#" },
      { text: "Careers", url: "#" },
      { text: "Press", url: "#" }
    ],
    legalLinks: [
      { text: "Privacy Policy", url: "#" },
      { text: "Terms of Service", url: "#" },
      { text: "Cookie Policy", url: "#" }
    ]
  },
  
  // Newsletter settings - Add this new section
  newsletter: {
    title: "Stay in the loop",
    description: "Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.",
    placeholder: "Enter your email",
    buttonText: "Subscribe",
    privacyText: "By subscribing you agree to our Privacy Policy"
  }
};

// Export configuration
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ShopnixConfig;
}