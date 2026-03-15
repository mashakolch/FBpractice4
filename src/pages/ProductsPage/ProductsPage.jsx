// export default function ProductsPage() {
//   const [products, setProducts] = useState([
//     { id: 1, name: "Телефон", categorie: "Техника", description: "Очень классный телефон", price: 60000, amount: 2 },
//     { id: 2, name: "Ноутбук", categorie: "Техника", description: "Очень хороший ноутбук", price: 100000, amount: 23 },
//     { id: 3, name: "Планшет", categorie: "Техника", description: "Отличный планшет", price: 45000, amount: 52 },
//     { id: 4, name: "Наушники", categorie: "Техника", description: "Очень классный телефон", price: 60000, amount: 42 },
//     { id: 5, name: "Зарядное устройство", categorie: "Техника", description: "Очень хороший ноутбук", price: 100000, amount: 23 },
//     { id: 6, name: "Защитное стекло", categorie: "Аксессуары", description: "Стекло", price: 720, amount: 52 },
//     { id: 7, name: "Чехол для телефона", categorie: "Аксессуары", description: "Очень модный чехол", price: 1000, amount: 29 },
//     { id: 8, name: "Клавиатура", categorie: "Техника", description: "Клавиатура настоящая", price: 5000, amount: 57 },
//     { id: 9, name: "Мышка", categorie: "Техника", description: "Просто беспроводная мышка", price: 1000, amount: 34 },
//     { id: 10, name: "Приставка", categorie: "Техника", description: "Игровая приставка", price: 60000, amount: 13 },
//     { id: 11, name: "Телевизор", categorie: "Техника", description: "Телевизор для просмотра Уральских пельменей", price: 100000, amount: 10 }

//   ]);
import React, { useEffect, useState } from "react";
import "./ProductsPage.scss";
import ProductsList from "../../components/ProductsList";
import ProductModal from "../../components/ProductModal";
import { api } from "../../api";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create"); // create | edit
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await api.getProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
      alert("Ошибка загрузки продуктов");
    } finally {
      setLoading(false);
    }
  };

  const openCreate = () => {
    setModalMode("create");
    setEditingProduct(null);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setModalMode("edit");
    setEditingProduct(product);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingProduct(null);
  };

  const handleDelete = async (id) => {
    const ok = window.confirm("Удалить продукт?");
    if (!ok) return;
    try {
      await api.deleteProduct(id);
      setProducts((prev) => prev.filter((product) => product.id !== id));
    } catch (err) {
      console.error(err);
      alert("Ошибка удаления продукта");
    }
  };

  const handleSubmitModal = async (payload) => {
    try {
      if (modalMode === "create") {
        const newProduct = await api.createProduct(payload);
        setProducts((prev) => [...prev, newProduct]);
      } else {
        const updatedProduct = await api.updateProduct(payload.id, payload);
        setProducts((prev) =>
          prev.map((product) => (product.id === payload.id ? updatedProduct : product))
        );
      }
      closeModal();
    } catch (err) {
      console.error(err);
      alert("Ошибка сохранения продукта");
    }
  };

  return (
    <div className="page">
      <header className="header">
        <div className="header__inner">
          <div className="brand">Products App</div>
          <div className="header__right">React</div>
        </div>
      </header>
      <input
        type="text"
        placeholder="Поиск товаров..."
        onChange={(e) => setSearchTerm(e.target.value)}
      />

// Фильтрация по категориям
      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="">Все категории</option>
        <option value="16">Электроника</option>
        <option value="18">Компьютеры</option>
      </select>

      <main className="main">
        <div className="container">
          <div className="toolbar">
            <h1 className="title">Продукты</h1>
            <button className="btn btn--primary" onClick={openCreate}>
              + Создать
            </button>
          </div>

          {loading ? (
            <div className="empty">Загрузка...</div>
          ) : (
            <ProductsList
              products={products}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </main>

      <footer className="footer">
        <div className="footer__inner">
          © {new Date().getFullYear()} Products App
        </div>
      </footer>

      <ProductModal
        open={modalOpen}
        mode={modalMode}
        initialProduct={editingProduct}
        onClose={closeModal}
        onSubmit={handleSubmitModal}
      />
    </div>
  );
}