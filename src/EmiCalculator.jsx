import { useMemo, useState } from 'react';

const initialValues = { amount: '1000000', rate: '8.5', years: '5' };

function validate(values) {
  const errors = {};
  const amount = Number(values.amount);
  const rate = Number(values.rate);
  const years = Number(values.years);

  if (values.amount === '' || !Number.isFinite(amount) || amount <= 0) {
    errors.amount = 'Enter a loan amount greater than 0.';
  }
  if (values.rate === '' || !Number.isFinite(rate) || rate < 0 || rate > 100) {
    errors.rate = 'Enter an annual rate from 0% to 100%.';
  }
  if (values.years === '' || !Number.isFinite(years) || years <= 0 || years > 50) {
    errors.years = 'Enter a tenure greater than 0 and no more than 50 years.';
  }
  return errors;
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

export default function EmiCalculator() {
  const [values, setValues] = useState(initialValues);
  const errors = validate(values);

  const result = useMemo(() => {
    if (Object.keys(errors).length) return null;
    const principal = Number(values.amount);
    const monthlyRate = Number(values.rate) / 100 / 12;
    const months = Number(values.years) * 12;
    const emi = monthlyRate === 0
      ? principal / months
      : principal * monthlyRate * (1 + monthlyRate) ** months
        / ((1 + monthlyRate) ** months - 1);
    return { emi, interest: emi * months - principal, months };
  }, [values, errors]);

  function update(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  return (
    <main className="page-shell">
      <header className="page-header">
        <span className="eyebrow">PLAN WITH CLARITY</span>
        <h1>Loan EMI calculator</h1>
        <p>Estimate your monthly payment and see what the interest adds up to.</p>
      </header>

      <section className="calculator" aria-label="Loan EMI calculator">
        <div className="form-panel">
          <div className="section-heading">
            <span className="step">01</span>
            <div><h2>Your loan details</h2><p>Enter the basics to get an estimate.</p></div>
          </div>
          <div className="fields">
            <Field label="Loan amount" name="amount" value={values.amount} onChange={update}
              error={errors.amount} prefix="₹" type="number" min="1" max="10000000000" step="10000" />
            <Field label="Annual interest rate" name="rate" value={values.rate} onChange={update}
              error={errors.rate} suffix="%" type="number" min="0" max="100" step="0.1" />
            <Field label="Loan tenure" name="years" value={values.years} onChange={update}
              error={errors.years} suffix="years" type="number" min="0.1" max="50" step="0.5" />
          </div>
          <p className="fine-print">Rates are annual. Tenure can include a fraction of a year.</p>
        </div>

        <aside className="result-panel" aria-live="polite" aria-label="Repayment estimate">
          <div className="result-topline"><span className="result-dot" /> YOUR ESTIMATE</div>
          {result ? (
            <>
              <p className="result-label">Monthly EMI</p>
              <p className="emi-value">{formatCurrency(result.emi)}<span> / month</span></p>
              <div className="result-divider" />
              <div className="result-row"><span>Total interest</span><strong>{formatCurrency(result.interest)}</strong></div>
              <div className="result-row"><span>Total repayment</span><strong>{formatCurrency(result.emi * result.months)}</strong></div>
              <p className="result-note">Across {Number(values.years)} years · {result.months} monthly payments</p>
            </>
          ) : (
            <div className="empty-result" role="status">
              <span className="empty-icon">↗</span>
              <p>Fix the highlighted fields to see your estimate.</p>
            </div>
          )}
        </aside>
      </section>
      <footer>EMI = P × r × (1 + r)<sup>n</sup> ÷ ((1 + r)<sup>n</sup> − 1) <span>· P: principal, r: monthly rate, n: number of payments</span></footer>
    </main>
  );
}

function Field({ label, name, value, onChange, error, prefix, suffix, ...inputProps }) {
  const id = `field-${name}`;
  return (
    <div className={`field ${error ? 'field-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        {prefix && <span className="input-affix prefix" aria-hidden="true">{prefix}</span>}
        <input id={id} name={name} value={value} onChange={onChange} aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined} {...inputProps} />
        {suffix && <span className="input-affix suffix" aria-hidden="true">{suffix}</span>}
      </div>
      {error && <p className="error-message" id={`${id}-error`}>{error}</p>}
    </div>
  );
}
