import React from "react";
import "../css/ExpensesList.css";

function ExpensesList({ transactions, onEdit, onDelete }) {
  return (
    <div className="expenses-page">
      <div className="expenses-container">
        <h2>Liste des Dépenses</h2>
        <table className="expenses-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Libellé</th>
              <th>Catégorie</th>
              <th>Montant</th>
              <th>Type</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td>{new Date(transaction.date).toLocaleDateString()}</td>
                <td>{transaction.note}</td>
                <td>{transaction.categorie}</td>
                <td
                  className={
                    transaction.type === "depense" ? "depense" : "revenu"
                  }
                >
                  {transaction.montant} TND
                </td>
                <td
                  className={
                    transaction.type === "depense" ? "depense" : "revenu"
                  }
                >
                  {transaction.type === "depense" ? "Dépense" : "Revenu"}
                </td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => onEdit(transaction)}
                  >
                    ✏️
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => onDelete(transaction.id)}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ExpensesList;
