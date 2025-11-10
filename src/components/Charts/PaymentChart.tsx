import React from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

export interface PaymentChartRow { month: number; payment: number; balance: number; }

interface PaymentChartProps { data: PaymentChartRow[]; }

export const PaymentChart: React.FC<PaymentChartProps> = ({ data }) => (
  <div className="payment-chart">
    <h2>График платежей</h2>
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" label={{ value: "Месяц", position: "insideBottomRight", offset: -5 }} />
        <YAxis label={{ value: "Сумма, ₽", angle: -90, position: "insideLeft" }} />
        <Tooltip formatter={(value: number) => value.toLocaleString("ru-RU")} />
        <Legend verticalAlign="top" height={36} />
        <Line type="monotone" dataKey="payment" stroke="#34a853" name="Платёж" />
        <Line type="monotone" dataKey="balance" stroke="#2c8f47" name="Остаток долга" />
      </LineChart>
    </ResponsiveContainer>
  </div>
);
