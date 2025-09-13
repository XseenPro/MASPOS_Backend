const db = require("../../config/database");

const index = async (req, res) => {
  try {
    const sales = await db("sales")
      .where("cashier_id", req.user.id)
      .orderBy("id", "desc");

    res.status(200).json({ message: "OK", data: sales });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Internal Server Error!" });
  }
};

const genInvoiceNo = () => {
  const d = new Date();
  const ymd = d.toISOString().slice(0, 10).replace(/-/g, "");
  const rnd = Math.floor(Math.random() * 900 + 100);
  return `INV-${ymd}-${rnd}`;
};

const checkout = async (req, res) => {
  const { items, paid } = req.body;
  const cashierId = req.user?.id;

  if (!Array.isArray(items) || items.length === 0)
    return res.status(422).json({ message: "Items kosong" });
  if (paid == null) return res.status(422).json({ message: "Field paid wajib diisi" });

  try {
    const result = await db.transaction(async (trx) => {
      const productIds = items.map((i) => i.product_id);
      const products = await trx("products").whereIn("id", productIds).forUpdate();

      const map = new Map(products.map((p) => [p.id, p]));
      let total = 0;
      const lines = [];

      for (const it of items) {
        const p = map.get(it.product_id);
        if (!p) throw new Error("Produk tidak ditemukan");
        if (p.stock < it.qty) throw new Error(`Stok ${p.name} tidak cukup`);
        const price = Number(p.price);
        const line_total = price * it.qty;
        total += line_total;
        lines.push({ product_id: p.id, name: p.name, qty: it.qty, price, line_total });
      }

      if (Number(paid) < Number(total)) throw new Error("Pembayaran kurang");

      const [sale] = await trx("sales")
        .insert({
          invoice_no: genInvoiceNo(),
          cashier_id: cashierId,
          total: Number(total),
          paid: Number(paid),
          change: Number(paid) - Number(total),
        })
        .returning("*");

      for (const l of lines) {
        await trx("sale_items").insert({
          sale_id: sale.id,
          product_id: l.product_id,
          qty: l.qty,
          price: l.price,
          line_total: l.line_total,
        });
        await trx("products")
          .where("id", l.product_id)
          .update({ stock: db.raw("stock - ?", [l.qty]), updated_at: db.fn.now() });
      }

      return {
        invoice_no: sale.invoice_no,
        total: Number(sale.total),
        paid: Number(sale.paid),
        change: Number(sale.change),
        items: lines,
        created_at: sale.created_at,
      };
    });

    res.status(201).json(result);
  } catch (e) {
    console.error(e);
    res.status(400).json({ message: e.message || "Checkout gagal" });
  }
};

module.exports = { checkout, index };
