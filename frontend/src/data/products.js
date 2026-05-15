// Mock plant product data
export const plantCategories = [
  "Indoor Plants",
  "Outdoor Plants",
  "Flowering Plants",
  "Succulents & Cactus",
  "Air Purifying Plants",
  "Medicinal Plants",
  "Fruit Plants",
  "Low Maintenance Plants",
];

const img = {
  monstera: "https://images.unsplash.com/photo-1599986827456-8d85a9242a10?crop=entropy&cs=srgb&fm=jpg&q=85&w=900",
  succulent: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?crop=entropy&cs=srgb&fm=jpg&q=85&w=900",
  indoor: "https://images.unsplash.com/photo-1680676960765-f18115aa7390?crop=entropy&cs=srgb&fm=jpg&q=85&w=900",
  fern: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=900&q=85",
  snake: "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=900&q=85",
  peace: "https://images.unsplash.com/photo-1593691512429-7b1ae3c81e6f?w=900&q=85",
  cactus: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=900&q=85",
  orchid: "https://images.unsplash.com/photo-1567748157439-651aca2ff064?w=900&q=85",
  rose: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=900&q=85",
  lavender: "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=900&q=85",
  aloe: "https://images.unsplash.com/photo-1509223197845-458ac2f51bb6?w=900&q=85",
  mint: "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?w=900&q=85",
  basil: "https://images.unsplash.com/photo-1618375569909-3c8616cf663b?w=900&q=85",
  lemon: "https://images.unsplash.com/photo-1620812097820-a25c64639f4d?w=900&q=85",
  strawberry: "https://images.unsplash.com/photo-1518635017498-87f514b751ba?w=900&q=85",
  pothos: "https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?w=900&q=85",
  zz: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=900&q=85",
  bonsai: "https://images.unsplash.com/photo-1599598425947-5ae0563c5b76?w=900&q=85",
  bamboo: "https://images.unsplash.com/photo-1591958911259-bee2173bdccc?w=900&q=85",
  palm: "https://images.unsplash.com/photo-1597055181300-e3633a917ca9?w=900&q=85",
  rubber: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=900&q=85",
  fiddle: "https://images.unsplash.com/photo-1632207171350-1c9a8b6e2dec?w=900&q=85",
  hibiscus: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=900&q=85",
  marigold: "https://images.unsplash.com/photo-1601900725931-4a36ec01f6ac?w=900&q=85",
  jasmine: "https://images.unsplash.com/photo-1610847499832-918a1c3c6811?w=900&q=85",
  echeveria: "https://images.unsplash.com/photo-1509937528035-ad76254b0356?w=900&q=85",
  jade: "https://images.unsplash.com/photo-1632304806786-2a17a8b3c570?w=900&q=85",
  spider: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=900&q=85",
  areca: "https://images.unsplash.com/photo-1602923668104-8f9e03e77e62?w=900&q=85",
  tulsi: "https://images.unsplash.com/photo-1611843467160-25afb8df1074?w=900&q=85",
};

export const products = [
  // Indoor
  { id: "p1", name: "Monstera Deliciosa", price: 38.0, category: "Indoor Plants", image: img.monstera, light: "Bright indirect", water: "Weekly", description: "The iconic Swiss-cheese plant with bold, fenestrated leaves that brings tropical drama to any room.", tags: ["popular","beginner"], stock: 12 },
  { id: "p2", name: "Fiddle Leaf Fig", price: 64.0, category: "Indoor Plants", image: img.fiddle, light: "Bright indirect", water: "Weekly", description: "Statement tree with violin-shaped leaves. A designer favorite.", tags: ["statement"], stock: 6 },
  { id: "p3", name: "Rubber Plant", price: 32.0, category: "Indoor Plants", image: img.rubber, light: "Medium light", water: "Bi-weekly", description: "Glossy burgundy leaves and an easygoing nature.", tags: ["easy"], stock: 14 },
  { id: "p4", name: "Pothos Golden", price: 18.0, category: "Indoor Plants", image: img.pothos, light: "Low to bright", water: "Weekly", description: "Trailing vines with heart-shaped leaves. Nearly impossible to kill.", tags: ["beginner","trailing"], stock: 30 },
  { id: "p5", name: "Areca Palm", price: 48.0, category: "Indoor Plants", image: img.areca, light: "Bright indirect", water: "Weekly", description: "Feathery fronds bring resort vibes home.", tags: [], stock: 9 },

  // Outdoor
  { id: "p6", name: "Bamboo Palm", price: 54.0, category: "Outdoor Plants", image: img.bamboo, light: "Partial sun", water: "Weekly", description: "Privacy and breeze in one elegant cluster.", tags: ["privacy"], stock: 7 },
  { id: "p7", name: "Boston Fern", price: 28.0, category: "Outdoor Plants", image: img.fern, light: "Partial shade", water: "Frequent", description: "Lush sword fronds — perfect for shady porches.", tags: ["classic"], stock: 16 },
  { id: "p8", name: "Lavender", price: 22.0, category: "Outdoor Plants", image: img.lavender, light: "Full sun", water: "Sparse", description: "Fragrant purple spires loved by bees.", tags: ["fragrant"], stock: 20 },

  // Flowering
  { id: "p9", name: "Phalaenopsis Orchid", price: 42.0, category: "Flowering Plants", image: img.orchid, light: "Bright indirect", water: "Ice cubes weekly", description: "Long-lasting blooms with a sculptural silhouette.", tags: ["gift"], stock: 11 },
  { id: "p10", name: "English Rose", price: 36.0, category: "Flowering Plants", image: img.rose, light: "Full sun", water: "Weekly", description: "Romantic ruffled blooms with deep fragrance.", tags: ["romantic"], stock: 8 },
  { id: "p11", name: "Hibiscus", price: 30.0, category: "Flowering Plants", image: img.hibiscus, light: "Full sun", water: "Weekly", description: "Showstopping tropical blooms in vibrant tones.", tags: ["tropical"], stock: 10 },
  { id: "p12", name: "Marigold", price: 12.0, category: "Flowering Plants", image: img.marigold, light: "Full sun", water: "Moderate", description: "Sun-bright blooms that keep pests at bay.", tags: ["beginner"], stock: 40 },
  { id: "p13", name: "Night Jasmine", price: 26.0, category: "Flowering Plants", image: img.jasmine, light: "Bright indirect", water: "Weekly", description: "Intoxicating evening fragrance.", tags: ["fragrant"], stock: 9 },

  // Succulents & Cactus
  { id: "p14", name: "Echeveria Rosette", price: 14.0, category: "Succulents & Cactus", image: img.echeveria, light: "Bright direct", water: "Sparse", description: "Geometric rosettes in dusty pastels.", tags: ["compact"], stock: 25 },
  { id: "p15", name: "Jade Plant", price: 20.0, category: "Succulents & Cactus", image: img.jade, light: "Bright direct", water: "Sparse", description: "Plump emerald leaves — said to bring prosperity.", tags: ["lucky"], stock: 18 },
  { id: "p16", name: "Golden Barrel Cactus", price: 34.0, category: "Succulents & Cactus", image: img.cactus, light: "Full sun", water: "Rare", description: "A glowing golden sphere of spines.", tags: ["sculptural"], stock: 10 },
  { id: "p17", name: "Mixed Succulent Trio", price: 24.0, category: "Succulents & Cactus", image: img.succulent, light: "Bright direct", water: "Sparse", description: "A curated trio in matte ceramic pots.", tags: ["gift","trio"], stock: 22 },

  // Air Purifying
  { id: "p18", name: "Snake Plant", price: 26.0, category: "Air Purifying Plants", image: img.snake, light: "Low to bright", water: "Rare", description: "Sword-like leaves that filter the air while you sleep.", tags: ["bedroom"], stock: 24 },
  { id: "p19", name: "Peace Lily", price: 28.0, category: "Air Purifying Plants", image: img.peace, light: "Low to medium", water: "Weekly", description: "White spathes and powerful air-cleaning.", tags: ["bloomer"], stock: 15 },
  { id: "p20", name: "Spider Plant", price: 16.0, category: "Air Purifying Plants", image: img.spider, light: "Bright indirect", water: "Weekly", description: "Arching ribbons that spawn baby plants.", tags: ["beginner"], stock: 28 },
  { id: "p21", name: "ZZ Plant", price: 30.0, category: "Air Purifying Plants", image: img.zz, light: "Low light", water: "Bi-weekly", description: "Glossy leaves that thrive on neglect.", tags: ["low-light"], stock: 17 },

  // Medicinal
  { id: "p22", name: "Aloe Vera", price: 18.0, category: "Medicinal Plants", image: img.aloe, light: "Bright direct", water: "Sparse", description: "Snap a leaf for cooling skin gel.", tags: ["healing"], stock: 26 },
  { id: "p23", name: "Holy Basil (Tulsi)", price: 14.0, category: "Medicinal Plants", image: img.tulsi, light: "Full sun", water: "Daily", description: "Sacred herb beloved for tea and immunity.", tags: ["sacred"], stock: 19 },
  { id: "p24", name: "Garden Mint", price: 10.0, category: "Medicinal Plants", image: img.mint, light: "Partial sun", water: "Frequent", description: "Refreshing in tea, mojitos, or sauces.", tags: ["culinary"], stock: 32 },

  // Fruit
  { id: "p25", name: "Meyer Lemon Tree", price: 78.0, category: "Fruit Plants", image: img.lemon, light: "Full sun", water: "Weekly", description: "Sweet-tart fruits all year on a compact tree.", tags: ["edible"], stock: 5 },
  { id: "p26", name: "Strawberry Pot", price: 22.0, category: "Fruit Plants", image: img.strawberry, light: "Full sun", water: "Frequent", description: "Sun-ripened berries from your balcony.", tags: ["edible"], stock: 14 },
  { id: "p27", name: "Sweet Basil", price: 9.0, category: "Fruit Plants", image: img.basil, light: "Full sun", water: "Frequent", description: "Caprese-ready leaves in 2 weeks.", tags: ["culinary"], stock: 35 },

  // Low Maintenance
  { id: "p28", name: "Bonsai Juniper", price: 56.0, category: "Low Maintenance Plants", image: img.bonsai, light: "Bright indirect", water: "Weekly", description: "A miniature meditation in green.", tags: ["zen"], stock: 7 },
  { id: "p29", name: "Lucky Bamboo", price: 16.0, category: "Low Maintenance Plants", image: img.bamboo, light: "Low to bright", water: "Water-grown", description: "Auspicious stalks that grow in water.", tags: ["lucky"], stock: 22 },
  { id: "p30", name: "Cast Iron Plant", price: 24.0, category: "Low Maintenance Plants", image: img.indoor, light: "Low light", water: "Bi-weekly", description: "Survives almost anything thrown at it.", tags: ["tough"], stock: 13 },
];

export const getProductById = (id) => products.find((p) => p.id === id);
