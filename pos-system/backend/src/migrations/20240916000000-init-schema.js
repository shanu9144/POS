/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      name: { type: Sequelize.STRING(100), allowNull: false },
      email: { type: Sequelize.STRING(150), allowNull: false, unique: true },
      password_hash: { type: Sequelize.STRING(255), allowNull: false },
      role: { type: Sequelize.ENUM('admin', 'manager', 'cashier', 'user'), allowNull: false, defaultValue: 'user' },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      last_login_at: { type: Sequelize.DATE, allowNull: true }
    });

    await queryInterface.createTable('products', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      sku: { type: Sequelize.STRING(64), allowNull: false, unique: true },
      barcode: { type: Sequelize.STRING(64), allowNull: true },
      name: { type: Sequelize.STRING(255), allowNull: false },
      description: { type: Sequelize.TEXT, allowNull: true },
      category_id: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true },
      price: { type: Sequelize.DECIMAL(10,2), allowNull: false },
      cost_price: { type: Sequelize.DECIMAL(10,2), allowNull: true },
      is_weighted: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      weight_unit: { type: Sequelize.STRING(10), allowNull: true },
      track_expiry: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') }
    });
    await queryInterface.addIndex('products', ['sku']);
    await queryInterface.addIndex('products', ['barcode']);
    await queryInterface.addIndex('products', ['name']);

    await queryInterface.createTable('product_batches', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      product_id: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'products', key: 'id' }, onDelete: 'CASCADE' },
      batch_no: { type: Sequelize.STRING(64), allowNull: false },
      expiry_date: { type: Sequelize.DATE, allowNull: true },
      quantity: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false },
      cost_price: { type: Sequelize.DECIMAL(10,2), allowNull: true }
    });

    await queryInterface.createTable('inventory', {
      product_id: { type: Sequelize.INTEGER.UNSIGNED, primaryKey: true, references: { model: 'products', key: 'id' }, onDelete: 'CASCADE' },
      quantity_on_hand: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      reserved_quantity: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      reorder_level: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 }
    });
    await queryInterface.addIndex('inventory', ['quantity_on_hand']);

    await queryInterface.createTable('suppliers', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      name: { type: Sequelize.STRING(150), allowNull: false },
      contact: { type: Sequelize.STRING(255), allowNull: true },
      payment_terms: { type: Sequelize.STRING(100), allowNull: true }
    });

    await queryInterface.createTable('purchase_orders', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      supplier_id: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'suppliers', key: 'id' } },
      status: { type: Sequelize.ENUM('draft', 'sent', 'received', 'cancelled'), allowNull: false, defaultValue: 'draft' },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      expected_date: { type: Sequelize.DATE, allowNull: true }
    });

    await queryInterface.createTable('customers', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      name: { type: Sequelize.STRING(150), allowNull: false },
      phone: { type: Sequelize.STRING(32), allowNull: true, unique: true },
      email: { type: Sequelize.STRING(150), allowNull: true },
      loyalty_points: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 }
    });

    await queryInterface.createTable('promotions', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      code: { type: Sequelize.STRING(64), allowNull: false, unique: true },
      type: { type: Sequelize.ENUM('percentage', 'fixed', 'bogo'), allowNull: false },
      value: { type: Sequelize.DECIMAL(10,2), allowNull: false },
      rules: { type: Sequelize.JSON, allowNull: true },
      starts_at: { type: Sequelize.DATE, allowNull: true },
      ends_at: { type: Sequelize.DATE, allowNull: true }
    });

    await queryInterface.createTable('transactions', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      transaction_uuid: { type: Sequelize.STRING(64), allowNull: false, unique: true },
      cashier_id: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'users', key: 'id' } },
      total_amount: { type: Sequelize.DECIMAL(10,2), allowNull: false },
      tax_amount: { type: Sequelize.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
      payment_method: { type: Sequelize.STRING(32), allowNull: false },
      status: { type: Sequelize.ENUM('pending', 'paid', 'refunded', 'void'), allowNull: false, defaultValue: 'pending' },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') }
    });
    await queryInterface.addIndex('transactions', ['created_at']);

    await queryInterface.createTable('transaction_items', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      transaction_id: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'transactions', key: 'id' }, onDelete: 'CASCADE' },
      product_id: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'products', key: 'id' } },
      batch_id: { type: Sequelize.INTEGER.UNSIGNED, allowNull: true, references: { model: 'product_batches', key: 'id' } },
      qty: { type: Sequelize.DECIMAL(10,3), allowNull: false },
      unit_price: { type: Sequelize.DECIMAL(10,2), allowNull: false },
      discount: { type: Sequelize.DECIMAL(10,2), allowNull: false, defaultValue: 0 }
    });

    await queryInterface.createTable('audit_logs', {
      id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      actor_id: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, references: { model: 'users', key: 'id' } },
      action_type: { type: Sequelize.STRING(64), allowNull: false },
      detail: { type: Sequelize.JSON, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') }
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('audit_logs');
    await queryInterface.dropTable('transaction_items');
    await queryInterface.dropTable('transactions');
    await queryInterface.dropTable('promotions');
    await queryInterface.dropTable('customers');
    await queryInterface.dropTable('purchase_orders');
    await queryInterface.dropTable('suppliers');
    await queryInterface.dropTable('inventory');
    await queryInterface.dropTable('product_batches');
    await queryInterface.dropTable('products');
    await queryInterface.dropTable('users');
  }
};


