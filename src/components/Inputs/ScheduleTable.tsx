import React from "react";

export interface ScheduleRow { month: number; payment: number; principal: number; interest: number; balance: number; }

interface ScheduleTableProps { schedule: ScheduleRow[]; monthsTotal: number; }

export const ScheduleTable: React.FC<ScheduleTableProps> = ({ schedule, monthsTotal }) => (
  <div className="schedule-table-container">
    <h2>Таблица платежей</h2>
    <div className="table-wrapper">
      <table className="schedule-table">
        <thead>
          <tr>
            <th>Месяц</th>
            <th>Платёж, ₽</th>
            <th>Основной долг, ₽</th>
            <th>Проценты, ₽</th>
            <th>Остаток долга, ₽</th>
          </tr>
        </thead>
        <tbody>
          {schedule.map((row) => (
            <tr key={row.month}>
              <td>{row.month}</td>
              <td>{row.payment.toLocaleString()}</td>
              <td>{row.principal.toLocaleString()}</td>
              <td>{row.interest.toLocaleString()}</td>
              <td>{row.balance.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={5}>Итого месяцев: {monthsTotal}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  </div>
);
