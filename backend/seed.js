import pkg from "pg";
import dotenv from "dotenv";
import { faker } from "@faker-js/faker";

const { Pool } = pkg;
dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function seedData() {
  try {
    console.log("🚀 Mulai seeding data...");

    // 1. Hapus data biar bersih
    await pool.query("DELETE FROM products");
    await pool.query("DELETE FROM categories");
    await pool.query("DELETE FROM suppliers");

    // 2. Insert kategori
    const kategori = [
      "Elektronik",
      "Pakaian",
      "Makanan",
      "Minuman",
      "Alat Tulis",
      "Perabot",
      "Kosmetik",
      "Aksesoris",
    ];
    const kategoriIds = [];

    for (const nama of kategori) {
      const res = await pool.query(
        "INSERT INTO categories (name) VALUES ($1) RETURNING id",
        [nama]
      );
      kategoriIds.push(res.rows[0].id);
    }

    // 3. Insert supplier
    const supplierIds = [];
    for (let i = 1; i <= 20; i++) {
        const nama = faker.company.name();
        const kontak = faker.internet.email({ firstName: nama.split(" ")[0] });
        const alamat = faker.location.streetAddress();
        const res = await pool.query(
            "INSERT INTO suppliers (name, contact, address) VALUES ($1, $2, $3) RETURNING id",
            [nama, kontak, alamat]
        );
        supplierIds.push(res.rows[0].id);
    }

    // 4. Insert barang (100 data)
    for (let i = 1; i <= 100; i++) {
        const kategori_id = kategoriIds[Math.floor(Math.random() * kategoriIds.length)];
        const supplier_id = supplierIds[Math.floor(Math.random() * supplierIds.length)];
        const namaBarang = faker.commerce.productName();
        const stok = Math.floor(Math.random() * 500) + 1;
        const harga = Math.floor(Math.random() * 100000) + 5000;

        await pool.query(
            "INSERT INTO products (name, category_id, supplier_id, stock, price) VALUES ($1, $2, $3, $4, $5)",
            [namaBarang, kategori_id, supplier_id, stok, harga]
        );
    }

    // 5. Insert transaksi (500 data)
    for (let i = 1; i <= 500; i++) {
      const productRes = await pool.query("SELECT id FROM products ORDER BY RANDOM() LIMIT 1");
      const product = productRes.rows[0];
      const quantity = Math.floor(Math.random() * 20) + 1;
      const type = Math.random() > 0.5 ? "IN" : "OUT"; // hasil acak — sekitar 50% transaksi bertipe "IN" dan 50% "OUT"
      const created_at = faker.date.between({ from: "2024-01-01", to: "2025-10-01" });
      const user_id = 2; // default admin

      await pool.query(
        "INSERT INTO stock_transactions (product_id, type, quantity, created_at, user_id) VALUES ($1, $2, $3, $4, $5)",
        [product.id, type, quantity, created_at, user_id]
      );
    }

    console.log("✅ Seeding selesai!");
    pool.end();
  } catch (err) {
    console.error("❌ Error seeding data:", err);
  }
}

seedData();
