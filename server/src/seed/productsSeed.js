import Product from "../models/Product.js";

const demoProducts = [
  {
    name: "Classic White T-Shirt",
    description: "Soft cotton T-shirt for everyday wear.",
    price: 15.99,
    imageUrl: "https://via.placeholder.com/300x300?text=White+T-Shirt",
    category: "Men",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    name: "Denim Jeans",
    description: "Slim fit blue denim jeans.",
    price: 39.99,
    imageUrl: "https://via.placeholder.com/300x300?text=Denim+Jeans",
    category: "Men",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    name: "Black Hoodie",
    description: "Cozy hoodie with front pocket.",
    price: 29.99,
    imageUrl: "https://via.placeholder.com/300x300?text=Black+Hoodie",
    category: "Men",
    sizes: ["M", "L", "XL"]
  },
  {
    name: "Summer Dress",
    description: "Floral print summer dress.",
    price: 45.0,
    imageUrl: "https://via.placeholder.com/300x300?text=Summer+Dress",
    category: "Women",
    sizes: ["S", "M", "L"]
  },
  {
    name: "Women's Jacket",
    description: "Stylish cropped jacket.",
    price: 59.99,
    imageUrl: "https://via.placeholder.com/300x300?text=Women+Jacket",
    category: "Women",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    name: "Leggings",
    description: "Comfortable stretch leggings.",
    price: 19.99,
    imageUrl: "https://via.placeholder.com/300x300?text=Leggings",
    category: "Women",
    sizes: ["S", "M", "L"]
  },
  {
    name: "Kids Graphic T-Shirt",
    description: "Fun graphic tee for kids.",
    price: 12.99,
    imageUrl: "https://via.placeholder.com/300x300?text=Kids+T-Shirt",
    category: "Kids",
    sizes: ["S", "M", "L"]
  },
  {
    name: "Kids Hoodie",
    description: "Warm hoodie for kids.",
    price: 24.99,
    imageUrl: "https://via.placeholder.com/300x300?text=Kids+Hoodie",
    category: "Kids",
    sizes: ["S", "M", "L"]
  },
  {
    name: "Kids Jeans",
    description: "Durable jeans for kids.",
    price: 22.5,
    imageUrl: "https://via.placeholder.com/300x300?text=Kids+Jeans",
    category: "Kids",
    sizes: ["S", "M", "L"]
  },
  {
    name: "Polo Shirt",
    description: "Smart casual polo shirt.",
    price: 25.0,
    imageUrl: "https://via.placeholder.com/300x300?text=Polo+Shirt",
    category: "Men",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    name: "Formal Shirt",
    description: "Long sleeve formal shirt.",
    price: 35.0,
    imageUrl: "https://via.placeholder.com/300x300?text=Formal+Shirt",
    category: "Men",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    name: "Skirt",
    description: "A-line skirt for women.",
    price: 28.0,
    imageUrl: "https://via.placeholder.com/300x300?text=Skirt",
    category: "Women",
    sizes: ["S", "M", "L"]
  },
  {
    name: "Blouse",
    description: "Elegant office blouse.",
    price: 32.0,
    imageUrl: "https://via.placeholder.com/300x300?text=Blouse",
    category: "Women",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    name: "Kids Shorts",
    description: "Comfortable cotton shorts.",
    price: 14.99,
    imageUrl: "https://via.placeholder.com/300x300?text=Kids+Shorts",
    category: "Kids",
    sizes: ["S", "M", "L"]
  },
  {
    name: "Kids Dress",
    description: "Cute dress for kids.",
    price: 27.99,
    imageUrl: "https://via.placeholder.com/300x300?text=Kids+Dress",
    category: "Kids",
    sizes: ["S", "M", "L"]
  },
  {
    name: "Tracksuit",
    description: "Comfortable tracksuit set.",
    price: 49.99,
    imageUrl: "https://via.placeholder.com/300x300?text=Tracksuit",
    category: "Men",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    name: "Cardigan",
    description: "Soft knit cardigan.",
    price: 38.5,
    imageUrl: "https://via.placeholder.com/300x300?text=Cardigan",
    category: "Women",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    name: "Rain Jacket",
    description: "Waterproof rain jacket.",
    price: 55.0,
    imageUrl: "https://via.placeholder.com/300x300?text=Rain+Jacket",
    category: "Men",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    name: "Winter Coat",
    description: "Warm winter coat.",
    price: 79.99,
    imageUrl: "https://via.placeholder.com/300x300?text=Winter+Coat",
    category: "Women",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    name: "Kids Jacket",
    description: "Warm jacket for kids.",
    price: 34.99,
    imageUrl: "https://via.placeholder.com/300x300?text=Kids+Jacket",
    category: "Kids",
    sizes: ["S", "M", "L"]
  }
];

export const seedDemoProducts = async () => {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(demoProducts);
    console.log("Seeded demo products");
  }
};
