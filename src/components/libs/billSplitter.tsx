"use client";

import { useState } from "react";
import { allocate, roundedSeparately } from "@/utils/allocate";

const BILL = 1_000_000; // 10,000.00 AFN in pul
const MAX_KWH = 500;
const COLORS = ["bg-share-1", "bg-share-2", "bg-share-3"];
const TEXT_COLORS = ["text-share-1", "text-share-2", "text-share-3"];

const formatAfn = (pul: number): string =>
  (pul / 100).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export default function BillSplitter(): React.ReactElement {
  const [usage, setUsage] = useState([160, 100, 340]);

  const shares = allocate(BILL, usage);
  const collected = shares.reduce((sum, share) => sum + share, 0);
  const difference = roundedSeparately(BILL, usage) - BILL;
  const isEmpty = collected === 0;

  const setUnit = (index: number, value: number) =>
    setUsage((current) => current.map((kwh, i) => (i === index ? value : kwh)));

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 text-ink sm:p-7">
      <h3 className="text-lg font-semibold">
        Split a {formatAfn(BILL)} AFN electricity bill
      </h3>
      <p className="mt-1 text-base text-muted">
        Drag to change what each household used.
      </p>

      <div className="mt-5 flex h-9 gap-1 overflow-hidden rounded-md bg-line" aria-hidden>
        {shares.map((share, index) => (
          <div
            key={index}
            className={`${COLORS[index]} transition-[flex-grow] duration-200`}
            style={{ flexGrow: share, flexBasis: 0 }}
          />
        ))}
      </div>

      <div className="mt-5 space-y-4">
        {usage.map((kwh, index) => (
          <div key={index}>
            <div className="flex items-baseline justify-between gap-3">
              <label htmlFor={`unit-${index}`}>
                <span className="font-semibold">Unit {index + 1}</span>{" "}
                <span className="text-muted">{kwh} kWh</span>
              </label>
              <span className="font-display font-medium tabular-nums">
                {formatAfn(shares[index])}
              </span>
            </div>
            <input
              id={`unit-${index}`}
              type="range"
              min={0}
              max={MAX_KWH}
              step={10}
              value={kwh}
              aria-valuetext={`${kwh} kilowatt hours, pays ${formatAfn(shares[index])} afghani`}
              onChange={(event) => setUnit(index, Number(event.target.value))}
              style={{ "--fill": `${(kwh / MAX_KWH) * 100}%` } as React.CSSProperties}
              className={`slider h-8 w-full ${TEXT_COLORS[index]}`}
            />
          </div>
        ))}
      </div>

      <div className="mt-4 border-t-2 border-ink pt-3">
        <p className="flex items-baseline justify-between gap-3">
          <span className="font-semibold">Total collected</span>
          <span className="font-display text-xl font-semibold tabular-nums">
            {formatAfn(collected)}
          </span>
        </p>
        <p className="mt-1 min-h-[3.2em] text-base text-muted">
          {isEmpty
            ? "Nobody used anything, so there is nothing to split. Give a unit some usage."
            : difference === 0
              ? "Rounding each share on its own would also work here. Try another split."
              : `Rounding each share on its own would collect ${formatAfn(BILL + difference)}, off by ${formatAfn(Math.abs(difference))}.`}
        </p>
      </div>
    </div>
  );
}
