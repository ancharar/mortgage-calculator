export type LoanType = "annuity" | "differentiated";

export interface ScheduleRow { month: number; payment: number; interest: number; principal: number; balance: number; }

export function calculateSchedule(principal: number, annualRate: number, months: number, type: LoanType) {
  const monthlyRate = annualRate / 12 / 100;
  const schedule: ScheduleRow[] = [];
  if(type === "annuity") {
    const payment = monthlyRate === 0 ? principal / months : (principal*monthlyRate)/(1-Math.pow(1+monthlyRate,-months));
    let balance = principal;
    for(let m=1; m<=months; m++){
      const interest = balance*monthlyRate;
      const principalPart = payment - interest;
      balance = Math.max(0, balance - principalPart);
      schedule.push({ month:m, payment, interest, principal:principalPart, balance });
    }
  } else {
    const principalPart = principal/months;
    let balance = principal;
    for(let m=1; m<=months; m++){
      const interest = balance*monthlyRate;
      const payment = principalPart + interest;
      balance = Math.max(0, balance - principalPart);
      schedule.push({ month:m, payment, interest, principal:principalPart, balance });
    }
  }
  const totalPayment = schedule.reduce((s,r)=>s+r.payment,0);
  const totalInterest = schedule.reduce((s,r)=>s+r.interest,0);
  return { schedule, totalPayment, totalInterest };
}
