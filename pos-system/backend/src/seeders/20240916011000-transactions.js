/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const [cashiers] = await queryInterface.sequelize.query("SELECT id FROM users WHERE role='cashier' ORDER BY id");
    const [products] = await queryInterface.sequelize.query('SELECT id, price FROM products ORDER BY id');
    const transactions = [];
    const items = [];
    const now = new Date();
    for (let i = 0; i < 50; i++) {
      const dayOffset = Math.floor(Math.random()*30);
      const created = new Date(now.getTime() - dayOffset*24*60*60*1000);
      const cashier = cashiers[i % cashiers.length];
      let total = 0;
      const tid = i + 1;
      const uuid = `tx-${tid}-${Math.random().toString(36).slice(2,8)}`;
      const lineCount = 1 + Math.floor(Math.random()*4);
      for (let l=0; l<lineCount; l++) {
        const p = products[(i + l) % products.length];
        const qty = 1 + Math.floor(Math.random()*3);
        const unit = Number(p.price);
        total += unit * qty;
        items.push({ transaction_id: tid, product_id: p.id, batch_id: null, qty, unit_price: unit, discount: 0 });
      }
      transactions.push({ cashier_id: cashier.id, transaction_uuid: uuid, total_amount: total.toFixed(2), tax_amount: (total*0.05).toFixed(2), payment_method: 'card', status: 'paid', created_at: created });
    }
    await queryInterface.bulkInsert('transactions', transactions);
    // Need actual IDs after insert; simplifying assumption of auto increment sequence
    // Map items transaction_id using the insert order (may differ on some DBs)
    const [txRows] = await queryInterface.sequelize.query('SELECT id FROM transactions ORDER BY id');
    const mapped = [];
    for (let i = 0; i < items.length; i++) {
      const tIndex = Math.floor(i / 3); // approximate grouping
      const txId = txRows[Math.min(tIndex, txRows.length-1)].id;
      const it = items[i];
      mapped.push({ ...it, transaction_id: txId });
    }
    await queryInterface.bulkInsert('transaction_items', mapped);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('transaction_items', null, {});
    await queryInterface.bulkDelete('transactions', null, {});
  }
};


