import React, { useEffect, useState } from "react";

export default function ProductModal({ open, mode, initialProduct, onClose, onSubmit }) {
  const [name, setName] = useState("");
  const [categorie, setCategorie] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    if (!open) return;
    
    if (initialProduct) {
      // Режим редактирования — заполняем поля
      setName(initialProduct.name ?? "");
      setCategorie(initialProduct.categorie ?? "");
      setDescription(initialProduct.description ?? "");
      setPrice(initialProduct.price ?? "");
      setAmount(initialProduct.amount ?? "");
    } else {
      // Режим создания — очищаем поля
      setName("");
      setCategorie("");
      setDescription("");
      setPrice("");
      setAmount("");
    }
  }, [open, initialProduct]);

  if (!open) return null;

  const title = mode === "edit" ? "Редактирование продукта" : "Создание продукта";

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const trimmedName = name.trim();
    const trimmedDesc = description.trim();
    const numCategorie = Number(categorie);
    const numPrice = Number(price);
    const numAmount = Number(amount);
    
    // Валидация
    if (!trimmedName) {
      alert("Введите название продукта");
      return;
    }
    
    if (!trimmedDesc) {
      alert("Введите описание продукта");
      return;
    }
    
    if (!Number.isFinite(numCategorie) || numCategorie <= 0) {
      alert("Введите корректный ID категории (положительное число)");
      return;
    }
    
    if (!Number.isFinite(numPrice) || numPrice < 0) {
      alert("Введите корректную цену (неотрицательное число)");
      return;
    }
    
    if (!Number.isFinite(numAmount) || numAmount < 0 || !Number.isInteger(numAmount)) {
      alert("Введите корректное количество (целое неотрицательное число)");
      return;
    }
    
    onSubmit({
      id: initialProduct?.id, // только для режима edit
      name: trimmedName,
      categorie: numCategorie,
      description: trimmedDesc,
      price: numPrice,
      amount: numAmount,
    });
  };

  return (
    <div className="backdrop" onMouseDown={onClose}>
      <div 
        className="modal" 
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog" 
        aria-modal="true"
      >
        <div className="modal__header">
          <div className="modal__title">{title}</div>
          <button className="iconBtn" onClick={onClose} aria-label="Закрыть">
            ✕
          </button>
        </div>
        
        <form className="form" onSubmit={handleSubmit}>
          <label className="label">
            Название продукта
            <input 
              className="input" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="Например, iPhone 15" 
              autoFocus 
            />
          </label>
          
          <label className="label">
            ID категории
            <input 
              className="input" 
              value={categorie} 
              onChange={(e) => setCategorie(e.target.value)} 
              placeholder="Например, 16" 
              type="number"
              min="1"
            />
          </label>
          
          <label className="label">
            Описание
            <textarea 
              className="input" 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              placeholder="Описание продукта..."
              rows="3"
            />
          </label>
          
          <label className="label">
            Цена (₽)
            <input 
              className="input" 
              value={price} 
              onChange={(e) => setPrice(e.target.value)} 
              placeholder="Например, 59990" 
              type="number"
              min="0"
              step="0.01"
            />
          </label>
          
          <label className="label">
            Количество на складе
            <input 
              className="input" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              placeholder="Например, 10" 
              type="number"
              min="0"
              step="1"
            />
          </label>
          
          <div className="modal__footer">
            <button type="button" className="btn" onClick={onClose}>
              Отмена
            </button>
            <button type="submit" className="btn btn--primary">
              {mode === "edit" ? "Сохранить" : "Создать"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}