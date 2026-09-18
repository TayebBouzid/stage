import React, { useEffect, useState } from "react";
import axios from "axios";
import ChartsSection from "../components/ChartsSection";
import '../css/Dashboard.css';

function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedType, setSelectedType] = useState("all");

  const fetchTransactions = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:3000/transactions", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const sorted = [...res.data]
        .filter((tx) => tx.date)
        .sort((a, b) => new Date(b.date) - new Date(a.date));

      setTransactions(sorted);
    } catch (err) {
      console.error("Erreur lors du chargement des transactions", err);
    }
  };

  useEffect(() => {
    fetchTransactions();
    console.log("aaaaa");
  }, []);

  useEffect(() => {
    console.log(transactions);
  }, [transactions]);

  const filteredTransactions = transactions.filter((tx) => {
    const txDate = new Date(tx.date);
    const monthMatch = selectedMonth
      ? txDate.getMonth() + 1 === parseInt(selectedMonth)
      : true;
    const typeMatch = selectedType === "all" ? true : tx.type === selectedType;
    return monthMatch && typeMatch;
  });
  const totalSolde = filteredTransactions.reduce((total, tx) => {
    return tx.type === "revenu"
      ? total + parseFloat(tx.montant)
      : total - parseFloat(tx.montant);
  }, 0);
  return (
    <>
      <div className="home-container">
        <div className="filterss-container">
          <div className="filterss">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            >
              <option value="">Tous les mois</option>
              {[...Array(12)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {new Date(0, i).toLocaleString("fr-FR", { month: "long" })}
                </option>
              ))}
            </select>

            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              <option value="all">Tous</option>
              <option value="depense">Dépense</option>
              <option value="revenu">Revenu</option>
            </select>

            <div className="solde">
              <strong>Solde : </strong>
              <span style={{ color: totalSolde >= 0 ? "green" : "red" }}>
                {totalSolde.toFixed(2)} TND
              </span>
            </div>
          </div>
        </div>
        <ChartsSection transactions={filteredTransactions} />
      </div>
    </>
  );
}

export default Dashboard;
