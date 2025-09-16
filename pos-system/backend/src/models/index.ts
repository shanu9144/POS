import { Sequelize, DataTypes } from 'sequelize';
import { sequelize } from '../config/db';

export const db = {
  sequelize,
  Sequelize
};

export const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
  password_hash: { type: DataTypes.STRING(255), allowNull: false },
  role: { type: DataTypes.ENUM('admin', 'manager', 'cashier', 'user'), allowNull: false, defaultValue: 'user' },
  created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
  updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
  last_login_at: { type: DataTypes.DATE, allowNull: true }
}, { tableName: 'users', timestamps: false });

export const Product = sequelize.define('Product', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  sku: { type: DataTypes.STRING(64), allowNull: false, unique: true },
  barcode: { type: DataTypes.STRING(64), allowNull: true },
  name: { type: DataTypes.STRING(255), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  category_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
  price: { type: DataTypes.DECIMAL(10,2), allowNull: false },
  cost_price: { type: DataTypes.DECIMAL(10,2), allowNull: true },
  is_weighted: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  weight_unit: { type: DataTypes.STRING(10), allowNull: true },
  track_expiry: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
  updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') }
}, { tableName: 'products', timestamps: false });

export const ProductBatch = sequelize.define('ProductBatch', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  product_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
  batch_no: { type: DataTypes.STRING(64), allowNull: false },
  expiry_date: { type: DataTypes.DATE, allowNull: true },
  quantity: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
  cost_price: { type: DataTypes.DECIMAL(10,2), allowNull: true }
}, { tableName: 'product_batches', timestamps: false });

export const Inventory = sequelize.define('Inventory', {
  product_id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true },
  quantity_on_hand: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  reserved_quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  reorder_level: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 }
}, { tableName: 'inventory', timestamps: false });

export const Supplier = sequelize.define('Supplier', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(150), allowNull: false },
  contact: { type: DataTypes.STRING(255), allowNull: true },
  payment_terms: { type: DataTypes.STRING(100), allowNull: true }
}, { tableName: 'suppliers', timestamps: false });

export const PurchaseOrder = sequelize.define('PurchaseOrder', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  supplier_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
  status: { type: DataTypes.ENUM('draft', 'sent', 'received', 'cancelled'), allowNull: false, defaultValue: 'draft' },
  created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
  expected_date: { type: DataTypes.DATE, allowNull: true }
}, { tableName: 'purchase_orders', timestamps: false });

export const Customer = sequelize.define('Customer', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(150), allowNull: false },
  phone: { type: DataTypes.STRING(32), allowNull: true, unique: true },
  email: { type: DataTypes.STRING(150), allowNull: true },
  loyalty_points: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 }
}, { tableName: 'customers', timestamps: false });

export const Promotion = sequelize.define('Promotion', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  code: { type: DataTypes.STRING(64), allowNull: false, unique: true },
  type: { type: DataTypes.ENUM('percentage', 'fixed', 'bogo'), allowNull: false },
  value: { type: DataTypes.DECIMAL(10,2), allowNull: false },
  rules: { type: DataTypes.JSON, allowNull: true },
  starts_at: { type: DataTypes.DATE, allowNull: true },
  ends_at: { type: DataTypes.DATE, allowNull: true }
}, { tableName: 'promotions', timestamps: false });

export const Transaction = sequelize.define('Transaction', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  transaction_uuid: { type: DataTypes.STRING(64), allowNull: false, unique: true },
  cashier_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
  total_amount: { type: DataTypes.DECIMAL(10,2), allowNull: false },
  tax_amount: { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
  payment_method: { type: DataTypes.STRING(32), allowNull: false },
  status: { type: DataTypes.ENUM('pending', 'paid', 'refunded', 'void'), allowNull: false, defaultValue: 'pending' },
  created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') }
}, { tableName: 'transactions', timestamps: false });

export const TransactionItem = sequelize.define('TransactionItem', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  transaction_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
  product_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
  batch_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
  qty: { type: DataTypes.DECIMAL(10,3), allowNull: false },
  unit_price: { type: DataTypes.DECIMAL(10,2), allowNull: false },
  discount: { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 }
}, { tableName: 'transaction_items', timestamps: false });

export const AuditLog = sequelize.define('AuditLog', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  actor_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
  action_type: { type: DataTypes.STRING(64), allowNull: false },
  detail: { type: DataTypes.JSON, allowNull: true },
  created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') }
}, { tableName: 'audit_logs', timestamps: false });

export const RefreshToken = sequelize.define('RefreshToken', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  user_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
  token_hash: { type: DataTypes.STRING(255), allowNull: false },
  expires_at: { type: DataTypes.DATE, allowNull: false },
  created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
  revoked_at: { type: DataTypes.DATE, allowNull: true },
  meta: { type: DataTypes.JSON, allowNull: true }
}, { tableName: 'refresh_tokens', timestamps: false });

// Associations
ProductBatch.belongsTo(Product, { foreignKey: 'product_id' });
Inventory.belongsTo(Product, { foreignKey: 'product_id' });
PurchaseOrder.belongsTo(Supplier, { foreignKey: 'supplier_id' });
Transaction.belongsTo(User, { foreignKey: 'cashier_id' });
TransactionItem.belongsTo(Transaction, { foreignKey: 'transaction_id' });
TransactionItem.belongsTo(Product, { foreignKey: 'product_id' });
TransactionItem.belongsTo(ProductBatch, { foreignKey: 'batch_id' });
RefreshToken.belongsTo(User, { foreignKey: 'user_id' });


