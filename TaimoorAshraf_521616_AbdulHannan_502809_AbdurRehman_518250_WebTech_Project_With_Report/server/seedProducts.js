require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/product');
const User = require('./models/user');
const CATEGORY_IMAGES = {
  Computer: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=500',
  Laptop: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
  Smartphone: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
  'Smart Watch': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
  Earbuds: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
  Desktop: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500',
  TV: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500',
  Tablet: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
  'Gaming Console': 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500',
  Headphones: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
  Speaker: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500',
  Camera: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
  Monitor: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
  Keyboard: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500',
  Mouse: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
  Accessories: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500'
};

const CATEGORIES = [
  'Computer',
  'Laptop',
  'Smartphone',
  'Smart Watch',
  'Earbuds',
  'Desktop',
  'TV',
  'Tablet',
  'Gaming Console',
  'Headphones',
  'Speaker',
  'Camera',
  'Monitor',
  'Keyboard',
  'Mouse',
  'Accessories'
];

const BRANDS = {
  Computer: ['Dell', 'HP', 'Lenovo', 'ASUS'],
  Laptop: ['Dell', 'HP', 'Lenovo', 'MacBook'],
  Smartphone: ['Apple', 'Samsung', 'Google', 'OnePlus'],
  'Smart Watch': ['Apple', 'Samsung', 'Garmin', 'Fitbit'],
  Earbuds: ['Apple', 'Sony', 'Bose', 'JBL'],
  Desktop: ['Dell', 'HP', 'ASUS', 'Corsair'],
  TV: ['Samsung', 'LG', 'Sony', 'TCL'],
  Tablet: ['Apple', 'Samsung', 'iPad', 'Huawei'],
  'Gaming Console': ['Sony', 'Microsoft', 'Nintendo', 'Valve'],
  Headphones: ['Sony', 'Bose', 'Sennheiser', 'Audio-Technica'],
  Speaker: ['JBL', 'Bose', 'UE Boom', 'Marshall'],
  Camera: ['Canon', 'Nikon', 'Sony', 'Fujifilm'],
  Monitor: ['Dell', 'LG', 'ASUS', 'MSI'],
  Keyboard: ['Corsair', 'Logitech', 'Razer', 'Mechanical'],
  Mouse: ['Logitech', 'Razer', 'Corsair', 'SteelSeries'],
  Accessories: ['Belkin', 'Anker', 'Generic', 'Premium']
};

const productTemplates = {
  Computer: [
    { name: 'High Performance Desktop PC', price: 1299, originalPrice: 1599 },
    { name: 'Gaming Desktop Computer', price: 1899, originalPrice: 2299 },
    { name: 'Professional Workstation PC', price: 2499, originalPrice: 2999 },
    { name: 'Budget Desktop Computer', price: 599, originalPrice: 799 }
  ],
  Laptop: [
    { name: 'Ultra Book Pro 15"', price: 1499, originalPrice: 1899 },
    { name: 'Gaming Laptop RTX', price: 1899, originalPrice: 2299 },
    { name: 'Business Laptop 14"', price: 999, originalPrice: 1299 },
    { name: 'Budget Laptop', price: 499, originalPrice: 699 }
  ],
  Smartphone: [
    { name: 'Premium Flagship Phone', price: 999, originalPrice: 1199 },
    { name: 'Mid-Range Smartphone', price: 699, originalPrice: 899 },
    { name: 'Budget Smartphone', price: 399, originalPrice: 499 },
    { name: 'Gaming Phone Beast', price: 1199, originalPrice: 1399 }
  ],
  'Smart Watch': [
    { name: 'Premium Smart Watch', price: 399, originalPrice: 499 },
    { name: 'Fitness Smart Watch', price: 299, originalPrice: 399 },
    { name: 'Budget Smart Watch', price: 149, originalPrice: 199 },
    { name: 'Sports Smart Watch', price: 349, originalPrice: 449 }
  ],
  Earbuds: [
    { name: 'Wireless Earbuds Pro', price: 249, originalPrice: 299 },
    { name: 'Noise Cancelling Earbuds', price: 199, originalPrice: 249 },
    { name: 'Budget Earbuds', price: 79, originalPrice: 99 },
    { name: 'Sport Earbuds', price: 129, originalPrice: 169 }
  ],
  Desktop: [
    { name: 'Gaming Desktop Tower', price: 1599, originalPrice: 1999 },
    { name: 'Professional Desktop', price: 2199, originalPrice: 2699 },
    { name: 'Compact Desktop PC', price: 799, originalPrice: 999 },
    { name: 'Mini Desktop', price: 599, originalPrice: 799 }
  ],
  TV: [
    { name: '65" 4K Smart TV', price: 799, originalPrice: 999 },
    { name: '55" 4K UHD TV', price: 599, originalPrice: 799 },
    { name: '75" 4K Premium TV', price: 1299, originalPrice: 1599 },
    { name: '43" Full HD Smart TV', price: 399, originalPrice: 499 }
  ],
  Tablet: [
    { name: 'Premium Tablet 12"', price: 799, originalPrice: 999 },
    { name: 'Mid-Range Tablet 10"', price: 499, originalPrice: 649 },
    { name: 'Budget Tablet 8"', price: 299, originalPrice: 399 },
    { name: 'Drawing Tablet Pro', price: 699, originalPrice: 899 }
  ],
  'Gaming Console': [
    { name: 'Latest Gaming Console', price: 499, originalPrice: 599 },
    { name: 'Premium Gaming System', price: 599, originalPrice: 699 },
    { name: 'Handheld Gaming Console', price: 299, originalPrice: 399 },
    { name: 'Classic Gaming Console', price: 199, originalPrice: 299 }
  ],
  Headphones: [
    { name: 'Premium Over-Ear Headphones', price: 399, originalPrice: 499 },
    { name: 'Noise Cancelling Headphones', price: 299, originalPrice: 399 },
    { name: 'Gaming Headphones', price: 149, originalPrice: 199 },
    { name: 'Studio Headphones', price: 199, originalPrice: 299 }
  ],
  Speaker: [
    { name: 'Portable Bluetooth Speaker', price: 149, originalPrice: 199 },
    { name: 'Home Speaker System', price: 299, originalPrice: 399 },
    { name: 'Premium Smart Speaker', price: 199, originalPrice: 249 },
    { name: 'Studio Monitor Speaker', price: 249, originalPrice: 349 }
  ],
  Camera: [
    { name: 'DSLR Camera Pro', price: 999, originalPrice: 1199 },
    { name: 'Mirrorless Camera', price: 1299, originalPrice: 1599 },
    { name: 'Compact Camera', price: 499, originalPrice: 699 },
    { name: 'Action Camera HD', price: 299, originalPrice: 399 }
  ],
  Monitor: [
    { name: '27" 4K Monitor', price: 399, originalPrice: 499 },
    { name: '32" Curved Gaming Monitor', price: 599, originalPrice: 799 },
    { name: '24" Full HD Monitor', price: 199, originalPrice: 299 },
    { name: '34" Ultra-Wide Monitor', price: 799, originalPrice: 999 }
  ],
  Keyboard: [
    { name: 'Mechanical Gaming Keyboard', price: 149, originalPrice: 199 },
    { name: 'Wireless Mechanical Keyboard', price: 179, originalPrice: 249 },
    { name: 'Budget Keyboard', price: 49, originalPrice: 79 },
    { name: 'RGB Gaming Keyboard', price: 129, originalPrice: 169 }
  ],
  Mouse: [
    { name: 'Gaming Mouse Pro', price: 79, originalPrice: 99 },
    { name: 'Wireless Mouse', price: 49, originalPrice: 69 },
    { name: 'Ergonomic Mouse', price: 59, originalPrice: 79 },
    { name: 'Precision Gaming Mouse', price: 89, originalPrice: 119 }
  ],
  Accessories: [
    { name: 'Phone Case Premium', price: 29, originalPrice: 39 },
    { name: 'Screen Protector Pack', price: 19, originalPrice: 29 },
    { name: 'USB-C Cable', price: 15, originalPrice: 25 },
    { name: 'Charging Dock', price: 49, originalPrice: 69 }
  ]
};

async function seedUsers() {
  const users = [
    {
      name: 'Admin User',
      email: 'admin@ecommerce.com',
      password: '123456',
      phone: '+92-300-1234567',
      role: 'admin',
      status: 'active',
      segment: 'vip',
      address: {
        location: 'Admin Plaza',
        city: 'Islamabad',
        state: 'Punjab',
        zipCode: '44000',
        country: 'Pakistan'
      }
    },
    {
      name: 'John Customer',
      email: 'john.customer@email.com',
      password: 'Customer@123',
      phone: '+92-300-2345678',
      role: 'customer',
      status: 'active',
      segment: 'loyal',
      totalOrders: 5,
      totalSpent: 4500,
      address: {
        location: '123 Main Street',
        city: 'Karachi',
        state: 'Sindh',
        zipCode: '75500',
        country: 'Pakistan'
      }
    },
    {
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      password: 'Customer@123',
      phone: '+92-300-3456789',
      role: 'customer',
      status: 'active',
      segment: 'regular',
      totalOrders: 2,
      totalSpent: 1200,
      address: {
        location: '456 Oak Avenue',
        city: 'Lahore',
        state: 'Punjab',
        zipCode: '54000',
        country: 'Pakistan'
      }
    },
    {
      name: 'Ahmed Khan',
      email: 'ahmed.khan@email.com',
      password: 'Customer@123',
      phone: '+92-300-4567890',
      role: 'customer',
      status: 'active',
      segment: 'new',
      totalOrders: 1,
      totalSpent: 350,
      address: {
        location: '789 Pine Road',
        city: 'Rawalpindi',
        state: 'Punjab',
        zipCode: '46000',
        country: 'Pakistan'
      }
    }
  ];

  const createdUsers = [];

  for (const userData of users) {
    const user = new User(userData);
    await user.save();
    createdUsers.push(user);
  }
  console.log(`✅ Successfully added ${createdUsers.length} users`);
  console.log(`👤 1 Admin user created: admin@ecommerce.com`);
  console.log(`👥 3 Customer users created:`);
  createdUsers.slice(1).forEach(user => {
    console.log(`   • ${user.name} (${user.email})`);
  });

  return createdUsers;
}

async function seedProducts() {
  try {
    await mongoose.connect(process.env.Mongo_Url);
    console.log('Connected to MongoDB');

    // Clear existing data (optional - comment out if you want to keep them)
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    const products = [];
    let productCount = 0;

    for (const category of CATEGORIES) {
      const categoryProducts = productTemplates[category] || [];
      const brands = BRANDS[category] || ['Generic'];

      categoryProducts.forEach((template, index) => {
        const product = {
          sku: `SKU-${category.substring(0, 3).toUpperCase()}-${index + 1}-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
          slug: `${template.name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}-${index}`,
          name: template.name,
          category,
          price: template.price,
          originalPrice: template.originalPrice,
          discount: Math.floor(((template.originalPrice - template.price) / template.originalPrice) * 100),
          stock: Math.floor(Math.random() * 100) + 10,
          brand: brands[index % brands.length],
          description: `High quality ${category.toLowerCase()} product. Perfect for daily use and professional work.`,
          shortDescription: `Best ${category.toLowerCase()} on the market`,
          weight: '1.5 kg',
          dimensions: '30x20x15 cm',
          isHot: Math.random() > 0.7,
          isTrending: Math.random() > 0.7,
          isNew: Math.random() > 0.6,
          isFeatured: Math.random() > 0.8,
          status: 'active',
          images: [{
            url: CATEGORY_IMAGES[category],
            name: `${template.name} Image`,
            isPrimary: true
          }],
          image: CATEGORY_IMAGES[category],
          tags: [category.toLowerCase(), 'electronics', 'quality'],
          specifications: [
            { key: 'Brand', value: brands[index % brands.length] },
            { key: 'Category', value: category },
            { key: 'Warranty', value: '1 Year' },
            { key: 'Color', value: 'Black' }
          ],
          sales: Math.floor(Math.random() * 500)
        };
        products.push(product);
        productCount++;
      });
    }

    // Seed users first
    console.log('\n🔐 Creating Users...\n');
    await seedUsers();

    // Then seed products
    console.log('\n📦 Creating Products...\n');
    const result = await Product.insertMany(products);
    console.log(`✅ Successfully added ${result.length} products`);
    console.log(`📊 Created 4 products for each of ${CATEGORIES.length} categories`);

    const stats = await Product.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    console.log('\n📈 Products by Category:');
    stats.forEach(stat => {
      console.log(`  ${stat._id}: ${stat.count} products`);
    });

    console.log('\n✨ Database seeding completed successfully!');
    console.log('─'.repeat(50));
    console.log('Login Credentials:');
    console.log('─'.repeat(50));
    console.log('Admin User: admin@ecommerce.com / Admin@123');
    console.log('Customer 1: john.customer@email.com / Customer@123');
    console.log('Customer 2: sarah.johnson@email.com / Customer@123');
    console.log('Customer 3: ahmed.khan@email.com / Customer@123');
    console.log('─'.repeat(50));

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\nConnection closed');
  }
}

seedProducts();
