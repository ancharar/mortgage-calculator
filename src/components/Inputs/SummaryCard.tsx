import React from "react";
import { formatCurrency } from "../../utils/format";

interface Props { firstPayment: number; overpayment: number; totalPayment: number; }

export const SummaryCard: React.FC<Props> = ({ firstPayment, overpayment, totalPayment }) => (
  <div className="summary-card">
    <p>Ежемесячный платёж: <b>{formatCurrency(firstPayment)}</b></p>
    <p>Переплата: <b>{formatCurrency(overpayment)}</b></p>
    <p>Всего выплат: <b>{formatCurrency(totalPayment)}</b></p>
  </div>
);
