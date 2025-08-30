import React from "react";
import PieChartComponent from "./PieChartComponent";
import BarChartComponent from "./BarChartComponent";
import "../css/HomePage.css";

function ChartsSection({ transactions }) {
  return (
    <div className="charts-section">
      <div className="chart-block">
        <h3>Répartition des catégories (Pie)</h3>
        
        <PieChartComponent transactions={transactions} />
      </div>

      <div className="chart-block">
        <h3>Évolution mensuelle</h3>
        <p>Solde mensuel (Revenus - Dépenses)</p>
        <BarChartComponent transactions={transactions} />
      </div>
    </div>
  );
}

export default ChartsSection;
