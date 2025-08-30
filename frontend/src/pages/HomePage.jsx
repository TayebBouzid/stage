import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ExpenseList from '../components/ExpensesList';
import AddExpenseForm from '../components/AddExpenseForm';
import ChartsSection from '../components/ChartsSection';
import '../css/HomePage.css';

function HomePage() {
  const [transactions, setTransactions] = useState([]);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const username = localStorage.getItem('username') || 'Utilisateur';

  const fetchTransactions = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:3000/transactions', {
        headers: { Authorization: `Bearer ${token}` },
      });

      const sorted = [...res.data]
        .filter(tx => tx.date)
        .sort((a, b) => new Date(b.date) - new Date(a.date));

      setTransactions(sorted);
    } catch (err) {
      console.error('Erreur lors du chargement des transactions', err);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleEdit = (transaction) => setEditingTransaction(transaction);
  const handleFormSubmit = () => {
    fetchTransactions();
    setEditingTransaction(null);
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:3000/transactions/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTransactions();
    } catch (err) {
      alert('Erreur lors de la suppression');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    window.location.href = '/';
  };

  const filteredTransactions = transactions.filter((tx) => {
    const txDate = new Date(tx.date);
    const monthMatch = selectedMonth
      ? txDate.getMonth() + 1 === parseInt(selectedMonth)
      : true;
    const typeMatch = selectedType === 'all' ? true : tx.type === selectedType;
    return monthMatch && typeMatch;
  });

  const totalSolde = filteredTransactions.reduce((total, tx) => {
    return tx.type === 'revenu'
      ? total + parseFloat(tx.montant)
      : total - parseFloat(tx.montant);
  }, 0);

  return (
    <>
      <div className="welcome-header">
        <h1 className="logo1">Budget<span className="zen">Zen</span></h1>
        <h1>Bienvenue, {username}</h1>
        <button onClick={handleLogout} className="logout-button">
          <span className="logout-icon">↠</span> Déconnexion
        </button>
      </div>

      <div className="home-container">
        <div className="spacer" />

        <div className="filters">
          <select value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)}>
            <option value="">Tous les mois</option>
            {[...Array(12)].map((_, i) => (
              <option key={i + 1} value={i + 1}>
                {new Date(0, i).toLocaleString('fr-FR', { month: 'long' })}
              </option>
            ))}
          </select>

          <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
            <option value="all">Tous</option>
            <option value="depense">Dépense</option>
            <option value="revenu">Revenu</option>
          </select>

          <div className="solde">
            <strong>Solde : </strong>
            <span style={{ color: totalSolde >= 0 ? 'green' : 'red' }}>
              {totalSolde.toFixed(2)} TND
            </span>
          </div>
        </div>

        <ChartsSection transactions={filteredTransactions} />

        <div className="main-content">
          <section className="section-block">
            <h2>Liste des Dépenses</h2>
            <ExpenseList
              transactions={filteredTransactions}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </section>

          <section className="section-block">
            <h2>{editingTransaction ? 'Modifier la dépense' : 'Ajouter une dépense'}</h2>
            <AddExpenseForm
              onSubmit={handleFormSubmit}
              editingTransaction={editingTransaction}
            />
          </section>
        </div>
      </div>
    </>
  );
}

export default HomePage;
