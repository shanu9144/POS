/** @type {import('sequelize-cli').Migration} */
const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const hash = await bcrypt.hash('Password@123', 10);
    await queryInterface.bulkInsert('users', [
      { name: 'Admin', email: 'admin@example.com', password_hash: hash, role: 'admin', created_at: now, updated_at: now },
      { name: 'Manager', email: 'manager@example.com', password_hash: hash, role: 'manager', created_at: now, updated_at: now },
      { name: 'Cashier One', email: 'cashier1@example.com', password_hash: hash, role: 'cashier', created_at: now, updated_at: now },
      { name: 'Cashier Two', email: 'cashier2@example.com', password_hash: hash, role: 'cashier', created_at: now, updated_at: now },
      { name: 'Cashier Three', email: 'cashier3@example.com', password_hash: hash, role: 'cashier', created_at: now, updated_at: now }
    ]);

    // Provided example for 3 products (as reference):
    // INSERT INTO products (sku, barcode, name, description, category_id, price, cost_price, is_weighted, weight_unit, created_at, updated_at)
    // VALUES
    // ('SKU-001','8901234567890','Full Cream Milk 1L','Fresh milk',1, 1.50, 1.00, false, NULL, NOW(), NOW()),
    // ('SKU-002','8901234567891','Whole Wheat Bread','500g loaf',2, 0.90, 0.40, false, NULL, NOW(), NOW()),
    // ('SKU-003','8901234567892','Bananas','Per kg',3, 1.20, 0.80, true, 'kg', NOW(), NOW());

    const products = [];
    const categories = [1,2,3];
    for (let i = 1; i <= 25; i++) {
      const isWeighted = i % 5 === 0;
      products.push({
        sku: `SKU-${String(i).padStart(3, '0')}`,
        barcode: `8901234567${String(890 + i).padStart(4, '0')}`,
        name: isWeighted ? `Produce Item ${i}` : `Grocery Item ${i}`,
        description: 'Sample product',
        category_id: categories[i % categories.length],
        price: (Math.random() * 10 + 0.5).toFixed(2),
        cost_price: (Math.random() * 6 + 0.3).toFixed(2),
        is_weighted: isWeighted,
        weight_unit: isWeighted ? 'kg' : null,
        track_expiry: i % 3 === 0,
        created_at: now,
        updated_at: now
      });
    }
    await queryInterface.bulkInsert('products', products);

    const [createdProducts] = await queryInterface.sequelize.query('SELECT id, track_expiry FROM products ORDER BY id');

    const batches = [];
    const inventory = [];
    const today = new Date();
    for (const p of createdProducts) {
      if (p.track_expiry) {
        for (let b = 1; b <= 2; b++) {
          const exp = new Date(today.getTime() + (30 * b) * 24 * 60 * 60 * 1000);
          batches.push({ product_id: p.id, batch_no: `BATCH-${p.id}-${b}`, expiry_date: exp, quantity: 20 * b, cost_price: (Math.random()*5+0.5).toFixed(2) });
        }
      }
      inventory.push({ product_id: p.id, quantity_on_hand: 100, reserved_quantity: 0, reorder_level: 10 });
    }
    if (batches.length) await queryInterface.bulkInsert('product_batches', batches);
    await queryInterface.bulkInsert('inventory', inventory);

    // customers
    const customers = [];
    for (let c = 1; c <= 20; c++) {
      customers.push({ name: `Customer ${c}`, phone: `999000${String(1000 + c)}`, email: `customer${c}@example.com`, loyalty_points: Math.floor(Math.random()*500) });
    }
    await queryInterface.bulkInsert('customers', customers);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('customers', null, {});
    await queryInterface.bulkDelete('inventory', null, {});
    await queryInterface.bulkDelete('product_batches', null, {});
    await queryInterface.bulkDelete('products', null, {});
    await queryInterface.bulkDelete('users', null, {});
  }
};


