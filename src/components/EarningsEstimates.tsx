"use client";
import { useState } from "react";
const currency = new Intl.NumberFormat("en-ZA", {
  style: "currency",
  currency: "ZAR",
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

function Range({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit = "",
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
}) {
  return (
    <label className="estimate-field">
      <span>
        {label}
        <strong>
          {unit}
          {value}
        </strong>
      </span>
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}
export function SellerEstimate() {
  const [order, setOrder] = useState(150),
    [orders, setOrders] = useState(15),
    [days, setDays] = useState(26);
  return (
    <section className="estimate market-wrap" id="calculator">
      <div>
        <p className="section-name">Store planning</p>
        <h2>Estimate monthly sales.</h2>
        <p>
          Adjust the average order and opening days to model your monthly sales before fees, refunds and
          costs.
        </p>
      </div>
      <div className="estimate-controls">
        <Range
          label="Average order value"
          unit="R"
          min={30}
          max={500}
          step={10}
          value={order}
          onChange={setOrder}
        />
        <Range label="Orders per day" min={1} max={100} value={orders} onChange={setOrders} />
        <Range label="Days open per month" min={1} max={31} value={days} onChange={setDays} />
        <div className="estimate-result">
          <span>Estimated monthly sales</span>
          <output>{currency.format(order * orders * days)}</output>
        </div>
      </div>
    </section>
  );
}
export function DriverEstimate() {
  const [trips, setTrips] = useState(40);
  return (
    <section id="earnings" className="estimate market-wrap">
      <div>
        <p className="section-name">Trip planning</p>
        <h2>Model a week on the road.</h2>
        <p>
          This example uses R35 per delivery. Your actual earnings depend on trips, distance and tips.
          Fuel and vehicle costs come out of your earnings.
        </p>
      </div>
      <div className="estimate-controls">
        <Range
          label="Deliveries per week"
          min={10}
          max={150}
          step={5}
          value={trips}
          onChange={setTrips}
        />
        <div className="estimate-result">
          <span>Illustrative week</span>
          <output>{currency.format(trips * 35)}</output>
        </div>
        <div className="estimate-month">
          <span>Four-week estimate</span>
          <output>{currency.format(trips * 140)}</output>
        </div>
      </div>
    </section>
  );
}
