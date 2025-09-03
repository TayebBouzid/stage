import React, { useState, useEffect } from "react";
import axios from "axios";
import "../css/AddExpenseForm.css";
import { toast } from "react-toastify";

function AddExpenseForm({ editingTransaction, onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    note: "",
    montant: "",
    type: "depense",
    date: "",
    categorie: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingTransaction) {
      setFormData({
        note: editingTransaction.note || "",
        montant: editingTransaction.montant || "",
        type: editingTransaction.type || "depense",
        date: editingTransaction.date
          ? editingTransaction.date.slice(0, 10)
          : "",
        categorie: editingTransaction.categorie || "",
      });
    }
  }, [editingTransaction]);

  const predefinedCategories = [
    "Alimentation",
    "Transport",
    "Logement",
    "Divertissement",
    "Santé",
    "Salaire",
    "Autre",
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const config = { headers: { Authorization: `Bearer ${token}` } };

      if (editingTransaction) {
        await axios.put(
          `http://localhost:3000/transactions/${editingTransaction.id}`,
          formData,
          config
        );
        toast.success("Transaction mise à jour");
      } else {
        await axios.post(
          "http://localhost:3000/transactions",
          formData,
          config
        );
        toast.success("Transaction ajoutée");
      }

      setFormData({
        note: "",
        montant: "",
        type: "depense",
        date: "",
        categorie: "",
      });

      if (onSubmit) onSubmit();
    } catch (error) {
      console.error("Erreur :", error.response?.data || error);
      toast.error("Erreur lors de l'envoi du formulaire");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-container">
      <form className="expense-form" onSubmit={handleSubmit}>
        <p className="x" onClick={onClose}>X</p>
        <h2>
          {editingTransaction ? "Modifier la dépense" : "Ajouter une dépense"}
        </h2>

        <input
          type="text"
          name="note"
          value={formData.note}
          onChange={handleChange}
          placeholder="Libellé"
          required
        />
        <input
          type="number"
          name="montant"
          value={formData.montant}
          onChange={handleChange}
          placeholder="Montant"
          required
        />
        <select name="type" value={formData.type} onChange={handleChange}>
          <option value="depense">Dépense</option>
          <option value="revenu">Revenu</option>
        </select>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
        <select
          name="categorie"
          value={formData.categorie}
          onChange={handleChange}
          required
        >
          <option value="">-- Choisir une catégorie --</option>
          {predefinedCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <button type="submit" disabled={loading}>
          {loading
            ? "En cours..."
            : editingTransaction
            ? "Mettre à jour"
            : "Ajouter"}
        </button>
      </form>
    </div>
  );
}

export default AddExpenseForm;
