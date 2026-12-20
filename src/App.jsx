import { useState } from "react";
import "./App.css";
import { calculateEMI } from "./utils/emiCalculator";

function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");

  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    }).format(value);

  const validateInputs = () => {
    const newErrors = {};

    const loanAmount  = Number(amount);
    const interestRate = Number(rate);
    const loanTenure = Number(tenure);

    if (
      amount.trim() === "" ||
      !Number.isFinite(loanAmount) ||
      loanAmount <= 0
    ) {
      newErrors.amount = "Enter a valid loan amount.";
    }

    if (
      rate.trim() === "" ||
      !Number.isFinite(interestRate) ||
      interestRate < 0
    ) {
      newErrors.rate = "Enter a valid interest rate.";
    }

    if (
      tenure.trim() === "" ||
      !Number.isFinite(loanTenure) ||
      !Number.isInteger(loanTenure) ||
      loanTenure <= 0
    ) {
      newErrors.tenure = "Enter a valid tenure in months.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleCalculate = (e) => {
    e.preventDefault();

    setResult(null);

    if (!validateInputs()) return;

    const principal = Number(amount);
    const annualRate = Number(rate);
    const months = Number(tenure);

    const emi = calculateEMI(
      principal,
      annualRate,
      months
    );

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    setResult({
      emi,
      totalPayment,
      totalInterest,
    });
  };

  const handleReset = () => {
    setAmount("");
    setRate("");
    setTenure("");
    setErrors({});
    setResult(null);
  };

  return (
    <div className="app">
      <div className="calculator">
        <h1>Loan EMI Calculator</h1>
        <p className="subtitle">
          Calculate your monthly loan payments easily.
        </p>

        <form onSubmit={handleCalculate} noValidate>
          <div className="form-group">
            <label>Loan Amount (₹)</label>
            <input
              type="number"
              min="0"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setResult(null);

                setErrors((prev) => ({
                  ...prev,
                  amount: "",
                }));
              }}
              placeholder="Enter loan amount"
            />
            {errors.amount && (
              <span className="error">
                {errors.amount}
              </span>
            )}
          </div>

          <div className="form-group">
            <label>Annual Interest Rate (%)</label>
            <input
              type="number"
              min="0"
              step="any"
              value={rate}
              onChange={(e) => {
                setRate(e.target.value);
                setResult(null);

                setErrors((prev) => ({
                  ...prev,
                  rate: "",
                }));
              }}
              placeholder="Enter interest rate"
            />
            {errors.rate && (
              <span className="error">
                {errors.rate}
              </span>
            )}
          </div>

          <div className="form-group">
            <label>Loan Tenure (Months)</label>
            <input
              type="number"
              min="1"
              step="1"
              value={tenure}
              onChange={(e) => {
                setTenure(e.target.value);
                setResult(null);
                
                setErrors((prev) => ({
                  ...prev,
                  tenure: "",
                }));
              }}
              placeholder="Enter tenure in months"
            />
            {errors.tenure && (
              <span className="error">
                {errors.tenure}
              </span>
            )}
          </div>

          <div className="actions">
            <button type="submit">
              Calculate EMI
            </button>

            <button
              type="button"
              className="reset"
              onClick={handleReset}
            >
              Reset
            </button>
          </div>
        </form>

        {result && (
          <div className="result">
            <h2>Loan Summary</h2>

            <div className="emi-highlight">
              <span>Monthly EMI</span>
              <h2>{formatCurrency(result.emi)}</h2>
            </div>

            <div className="result-row">
              <span>Principal Amount</span>
              <strong>{formatCurrency(Number(amount))}</strong>
            </div>

            <div className="result-row">
              <span>Total Interest</span>
              <strong>
                {formatCurrency(result.totalInterest)}
              </strong>
            </div>

            <div className="result-row total">
              <span>Total Payment</span>
              <strong>
                {formatCurrency(result.totalPayment)}
              </strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;