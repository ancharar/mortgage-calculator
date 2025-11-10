import { useState, useEffect } from "react";
import { useLoanForm } from "../hooks/useLoanForm";
import { SummaryCard } from "./Inputs/SummaryCard";
import { ScheduleTable, type ScheduleRow } from "./Inputs/ScheduleTable";
import { PaymentChart, type PaymentChartRow } from "./Charts/PaymentChart";

export default function MortgageCalculator() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { form, months, schedule, totalPayment, overpayment, firstPayment, values, handleSubmit } =
    useLoanForm((data) => {
      console.log("Форма отправлена:", data);
      setIsSubmitted(true); // Показываем результаты
    });

  // Сбрасываем isSubmitted при изменении любых полей формы
  useEffect(() => {
    setIsSubmitted(false);
  }, [values.amount, values.annualRate, values.term, values.termUnit, values.type]);

  const paymentChartData: PaymentChartRow[] = schedule.map((r) => ({
    month: r.month,
    payment: +r.payment.toFixed(2),
    balance: +r.balance.toFixed(2),
  }));

  return (
    <div className="calculator-container">
      <h1 className="calculator-title">Калькулятор кредита / ипотеки</h1>
      <p className="calculator-subtitle">
        Введите параметры кредита и нажмите "Рассчитать", чтобы увидеть график платежей, таблицу и итоговые значения.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit?.();
        }}
        className="calculator-form"
      >
        <div className="field">
          <label>Сумма кредита</label>
          <input type="number" placeholder="Введите сумму, ₽" {...form.register("amount")} />
          {form.formState.errors.amount && <div className="error">{form.formState.errors.amount.message}</div>}
        </div>

        <div className="field">
          <label>Процент (годовых)</label>
          <input type="number" step="0.01" placeholder="Введите процент" {...form.register("annualRate")} />
          {form.formState.errors.annualRate && <div className="error">{form.formState.errors.annualRate.message}</div>}
        </div>

        <div className="field">
          <label>Срок</label>
          <div className="term-input">
            <input type="number" placeholder="Срок" {...form.register("term")} />
            <select {...form.register("termUnit")}>
              <option value="years">лет</option>
              <option value="months">мес.</option>
            </select>
          </div>
          {form.formState.errors.term && <div className="error">{form.formState.errors.term.message}</div>}
        </div>

        <div className="field">
          <label>Тип кредита</label>
          <select {...form.register("type")}>
            <option value="annuity">Аннуитетный</option>
            <option value="differentiated">Дифференцированный</option>
          </select>
        </div>

        <button type="submit">Рассчитать</button>
      </form>

      {/* Показываем только после нажатия кнопки */}
      {isSubmitted && schedule.length > 0 && (
        <>
          <SummaryCard firstPayment={firstPayment} overpayment={overpayment} totalPayment={totalPayment} />
          <PaymentChart data={paymentChartData} />
          <ScheduleTable schedule={schedule as ScheduleRow[]} monthsTotal={months} />
        </>
      )}
    </div>
  );
}
