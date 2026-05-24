const products = {
  electronics: {
    category: "Electronics",
    desc: "Gadgets & devices",
    items: [
      { id: "ELC-001", name: "Pro Wireless Earbuds", price: 129.99, stock: 84, rating: 4.7, tags: ["audio", "wireless"] },
      { id: "ELC-002", name: "Smart LED Desk Lamp", price: 49.99, stock: 210, rating: 4.5, tags: ["lighting", "smart"] },
      { id: "ELC-003", name: "USB-C Charging Hub", price: 34.99, stock: 165, rating: 4.6, tags: ["charging", "port"] },
      { id: "ELC-004", name: "Portable Power Bank 20000mAh", price: 59.99, stock: 73, rating: 4.4, tags: ["battery", "portable"] },
      { id: "ELC-005", name: "Mechanical Keyboard TKL", price: 89.99, stock: 48, rating: 4.8, tags: ["keyboard", "gaming"] }
    ]
  },
  clothing: {
    category: "Clothing",
    desc: "Apparel & fashion",
    items: [
      { id: "CLT-001", name: "Classic Slim Fit Jeans", price: 54.99, stock: 320, rating: 4.3, tags: ["denim", "casual"] },
      { id: "CLT-002", name: "Merino Wool Sweater", price: 79.99, stock: 95, rating: 4.6, tags: ["wool", "winter"] },
      { id: "CLT-003", name: "Athletic Running Shorts", price: 29.99, stock: 480, rating: 4.4, tags: ["sport", "breathable"] },
      { id: "CLT-004", name: "Trench Coat Beige", price: 149.99, stock: 42, rating: 4.7, tags: ["outerwear", "formal"] },
      { id: "CLT-005", name: "Cotton Crew Neck Tee", price: 19.99, stock: 670, rating: 4.2, tags: ["basics", "cotton"] }
    ]
  },
  furniture: {
    category: "Furniture",
    desc: "Home & office",
    items: [
      { id: "FRN-001", name: "Ergonomic Office Chair", price: 299.99, stock: 28, rating: 4.8, tags: ["ergonomic", "office"] },
      { id: "FRN-002", name: "Floating Wall Shelf Set", price: 44.99, stock: 130, rating: 4.5, tags: ["storage", "wall"] },
      { id: "FRN-003", name: "Solid Oak Coffee Table", price: 199.99, stock: 15, rating: 4.9, tags: ["oak", "living room"] },
      { id: "FRN-004", name: "Minimalist Bookcase 5-Tier", price: 89.99, stock: 56, rating: 4.3, tags: ["storage", "minimal"] },
      { id: "FRN-005", name: "Convertible Sofa Bed", price: 399.99, stock: 9, rating: 4.6, tags: ["sofa", "multi-use"] }
    ]
  },
  food: {
    category: "Food & Drink",
    desc: "Groceries & beverages",
    items: [
      { id: "FDD-001", name: "Cold Brew Coffee Pack (12)", price: 22.99, stock: 540, rating: 4.6, tags: ["coffee", "ready-to-drink"] },
      { id: "FDD-002", name: "Organic Rolled Oats 1kg", price: 7.49, stock: 980, rating: 4.4, tags: ["organic", "breakfast"] },
      { id: "FDD-003", name: "Mixed Nut & Seed Blend 500g", price: 14.99, stock: 310, rating: 4.7, tags: ["snack", "protein"] },
      { id: "FDD-004", name: "Extra Virgin Olive Oil 1L", price: 18.99, stock: 220, rating: 4.8, tags: ["oil", "cooking"] },
      { id: "FDD-005", name: "Matcha Green Tea Powder 100g", price: 16.49, stock: 175, rating: 4.5, tags: ["tea", "antioxidant"] }
    ]
  },
  sports: {
    category: "Sports",
    desc: "Fitness & outdoors",
    items: [
      { id: "SPT-001", name: "Adjustable Dumbbell Set 5–30kg", price: 189.99, stock: 33, rating: 4.8, tags: ["weights", "gym"] },
      { id: "SPT-002", name: "Yoga Mat Non-Slip 6mm", price: 34.99, stock: 275, rating: 4.6, tags: ["yoga", "fitness"] },
      { id: "SPT-003", name: "Resistance Band Kit (5 levels)", price: 24.99, stock: 460, rating: 4.5, tags: ["bands", "stretching"] },
      { id: "SPT-004", name: "Trail Running Backpack 20L", price: 79.99, stock: 61, rating: 4.7, tags: ["running", "outdoor"] },
      { id: "SPT-005", name: "Foam Roller Deep Tissue", price: 29.99, stock: 190, rating: 4.4, tags: ["recovery", "massage"] }
    ]
  }
};