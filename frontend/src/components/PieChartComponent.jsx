import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#a463f2', '#f2649c', '#ff6666'];

function PieChartComponent({ transactions }) {
  const categoryTotals = transactions.reduce((acc, tx) => {
    const key = tx.categorie || 'Autre';
    acc[key] = acc[key] || 0;
    acc[key] += parseFloat(tx.montant);
    return acc;
  }, {});

  const data = Object.entries(categoryTotals).map(([categorie, montant]) => ({
    name: categorie,
    value: parseFloat(montant.toFixed(2)),
  }));

  return (
    <div className="chart-box">
     
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PieChartComponent;
