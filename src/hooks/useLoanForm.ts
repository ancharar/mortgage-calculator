import { useMemo } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { calculateSchedule, type LoanType } from "../utils/calc";

const schema = z.object({
  amount: z.coerce.number().min(100),
  annualRate: z.coerce.number().min(0).max(100),
  term: z.coerce.number().int().min(1),
  termUnit: z.enum(["years", "months"]),
  type: z.enum(["annuity", "differentiated"]),
});

export type LoanFormValues = z.infer<typeof schema>;

export const useLoanForm = (onSubmit?: SubmitHandler<LoanFormValues>) => {
  const form = useForm<LoanFormValues>({ resolver: zodResolver(schema) as any, mode: "onChange", defaultValues: { amount: 3000000, annualRate: 7.5, term: 20, termUnit: "years", type: "annuity" } });

  const values = form.watch();
  const months = values.termUnit === "years" ? values.term * 12 : values.term;

  const { schedule, totalPayment, totalInterest } = useMemo(() => {
    if (!values.amount || !months) return { schedule: [], totalPayment: 0, totalInterest: 0 };
    return calculateSchedule(values.amount, values.annualRate, months, values.type as LoanType);
  }, [values, months]);

  return { form, values, months, schedule, totalPayment, totalInterest, overpayment: totalPayment - values.amount, firstPayment: schedule[0]?.payment || 0, handleSubmit: onSubmit ? form.handleSubmit(onSubmit) : undefined };
};
