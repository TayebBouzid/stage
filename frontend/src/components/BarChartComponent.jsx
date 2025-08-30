import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

function BarChartComponent({ transactions }) {

  const grouped = transactions.reduce((acc, transaction) => {
    const date = new Date(transaction.date);
    const mois = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

    if (!acc[mois]) {
      acc[mois] = { revenus: 0, depenses: 0 };
    }

    if (transaction.type === "revenu") {
      acc[mois].revenus += Number(transaction.montant);
    } else if (transaction.type === "depense") {
      acc[mois].depenses += Number(transaction.montant);
    }

    return acc;
  }, {});

  // Convertir en tableau et calculer le solde
  const data = Object.keys(grouped).map((mois) => ({
    mois,
    solde: grouped[mois].revenus - grouped[mois].depenses,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} barCategoryGap={20}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="mois" 
          axisLine={false} 
          tickLine={false} 
          tick={{ dy: 10 }}
        />
        <YAxis domain={['dataMin - 50', 'dataMax + 50']} />
        <Tooltip formatter={(value) => `${value} DT`} />
        <ReferenceLine y={0} stroke="#000" strokeWidth={1.5} />
        <Bar dataKey="solde" fill="rgba(34, 139, 34, 0.7)" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default BarChartComponent;
