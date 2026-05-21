const dotenv = require('dotenv');
dotenv.config();

const connectDB  = require('./db');
const Category   = require('../models/Category');

const seedData = [
  {
    name: 'Women',
    slug: 'women',
    subcategories: [
      { name: 'Dresses',  slug: 'dresses'  },
      { name: 'Tops',     slug: 'tops'     },
      { name: 'Sarees',   slug: 'sarees'   },
      { name: 'Skincare', slug: 'skincare' },
      { name: 'Lipcare',  slug: 'lipcare'  }
    ]
  },
  {
    name: 'Men',
    slug: 'men',
    subcategories: [
      { name: 'Shirts',   slug: 'shirts'   },
      { name: 'Trousers', slug: 'trousers' },
      { name: 'Sneakers', slug: 'sneakers' }
    ]
  },
  {
    name: 'Kids',
    slug: 'kids',
    subcategories: [
      { name: 'T-Shirts', slug: 't-shirts' },
      { name: 'Toys',     slug: 'toys'     },
      { name: 'Shoes',    slug: 'shoes'    }
    ]
  }
];

const seed = async () => {
  await connectDB();
  await Category.deleteMany({});
  console.log('Old categories cleared');
  await Category.insertMany(seedData);
  console.log('Categories seeded successfully!');
  process.exit();
};

seed();