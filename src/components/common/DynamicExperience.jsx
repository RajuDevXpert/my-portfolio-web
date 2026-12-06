"use client";

import { useSyncExternalStore } from "react";
import { Counter } from "@/components/common/Counter";
import { getExperienceMetrics, getPortfolioSummary } from "@/lib/experience";

const emptySubscribe = () => () => {};

export function DynamicSummary({ initialSummary }) {
  const summary = useSyncExternalStore(
    emptySubscribe,
    () => getPortfolioSummary(new Date()),
    () => initialSummary || getPortfolioSummary()
  );

  return <>{summary}</>;
}

export function DynamicExperienceCounter() {
  const formatted = useSyncExternalStore(
    emptySubscribe,
    () => getExperienceMetrics(new Date()).formatted,
    () => getExperienceMetrics().formatted
  );

  const numericValue = parseFloat(formatted);
  const decimals = formatted.includes(".") ? 1 : 0;

  return (
    <Counter
      to={numericValue}
      decimals={decimals}
      duration={1}
      suffix="+"
    />
  );
}

export function DynamicExperienceBadge() {
  const formatted = useSyncExternalStore(
    emptySubscribe,
    () => getExperienceMetrics(new Date()).formatted,
    () => getExperienceMetrics().formatted
  );

  return <>{formatted} Years Exp</>;
}
