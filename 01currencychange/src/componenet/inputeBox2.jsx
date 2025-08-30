import { useId } from "react";
import "./InputeBox.css";

function InputBox({
  label,
  amount,
  OnamountChange,
  currecnyoption = [],
  oncurrencyChange,
  selectcurrency = "usd",
  currecydisabled = false,
  amoutdisabled = false,
  className = "",
}) {
  const inputeId = useId();
  return (
    <div
      className={`card p-4 shadow-sm border-0 rounded-4 d-flex flex-row gap-4 align-items-center ${className}`}
    >
      {/* Left Input Section */}
      <div className="w-50">
        <label htmlFor={inputeId} className="form-label fw-semibold text-muted">
          {label}
        </label>
        <input
          id={inputeId}
          className="form-control form-control-lg"
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) =>
            OnamountChange && OnamountChange(Number(e.target.value))
          }
          disabled={amoutdisabled}
        />
      </div>

      {/* Right Currency Section */}
      <div className="w-50 text-end">
        <p className="fw-semibold text-muted small mb-2">Currency Type</p>
        <select
          className="form-select form-select-lg"
          value={selectcurrency}
          onChange={(e) => oncurrencyChange && oncurrencyChange(e.target.value)}
          disabled={currecydisabled}
        >
          {currecnyoption.map((currency) => (
            <option key={currency} value={currency}>
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
