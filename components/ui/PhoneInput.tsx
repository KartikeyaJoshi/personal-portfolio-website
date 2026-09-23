"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { countryCodes } from "@/data/country-codes";

export interface PhoneInputProps {
  id?: string;
  label?: string;
  /** ISO country code, e.g. "IN" */
  countryIso: string;
  phone: string;
  onCountryIsoChange: (iso: string) => void;
  onPhoneChange: (phone: string) => void;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

export function PhoneInput({
  id = "phone",
  label = "Mobile No",
  countryIso,
  phone,
  onCountryIsoChange,
  onPhoneChange,
  required,
  disabled,
  className,
}: PhoneInputProps) {
  const fieldClass =
    "h-12 rounded-input bg-bg-card border border-border-custom/65 text-text-primary text-base font-body transition-all duration-300 focus:outline-none focus:border-accent-green/70 focus:ring-4 focus:ring-accent-green/5 hover:border-border-custom/80 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className={cn("flex w-full flex-col gap-2.5", className)}>
      {label && (
        <label
          htmlFor={id}
          className="select-none font-body text-sm font-semibold text-text-primary"
        >
          {label}
        </label>
      )}
      <div className="flex min-w-0 gap-2.5">
        <select
          aria-label="Country"
          value={countryIso}
          onChange={(e) => onCountryIsoChange(e.target.value)}
          disabled={disabled}
          required={required}
          className={cn(
            fieldClass,
            "w-[11.5rem] shrink-0 cursor-pointer appearance-none bg-[length:0.85rem] bg-[right_0.65rem_center] bg-no-repeat px-2.5 pr-8 sm:w-[14rem] sm:px-3",
            "bg-[url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 fill=%27none%27 viewBox=%270 0 24 24%27 stroke=%27%2394A3B8%27%3E%3Cpath stroke-linecap=%27round%27 stroke-linejoin=%27round%27 stroke-width=%271.8%27 d=%27M6 9l6 6 6-6%27/%3E%3C/svg%3E')]"
          )}
        >
          {countryCodes.map((c) => (
            <option key={c.code} value={c.code}>
              {c.flag} {c.dial} {c.label}
            </option>
          ))}
        </select>
        <input
          id={id}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="Enter mobile number"
          value={phone}
          onChange={(e) => onPhoneChange(e.target.value.replace(/[^\d\s-]/g, ""))}
          required={required}
          disabled={disabled}
          className={cn(fieldClass, "min-w-0 flex-1 px-4 placeholder:text-text-muted")}
        />
      </div>
    </div>
  );
}
