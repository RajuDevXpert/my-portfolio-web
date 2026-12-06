// Career start date: June 2023
export const CAREER_START_YEAR = 2023;
export const CAREER_START_MONTH = 6; // 1-indexed (6 = June)

/**
 * Calculates total experience from June 2023 up to `referenceDate`,
 * updating automatically every month.
 */
export function getExperienceMetrics(referenceDate = new Date()) {
  const year = referenceDate.getFullYear();
  const month = referenceDate.getMonth() + 1;
  const totalMonths = Math.max(
    0,
    (year - CAREER_START_YEAR) * 12 + (month - CAREER_START_MONTH)
  );
  const years = Math.floor((totalMonths / 12) * 10) / 10;
  const decimals = Number.isInteger(years) ? 0 : 1;
  const formatted = `${years.toFixed(decimals)}+`;

  return {
    totalMonths,
    years,
    decimals,
    formatted,
  };
}

export function getPortfolioSummary(referenceDate = new Date()) {
  const { formatted } = getExperienceMetrics(referenceDate);
  return `Frontend Developer (React.js & Next.js) with ${formatted} years of hands-on experience building responsive web platforms, multi-role admin dashboards, and AI-assisted backend systems. Skilled in React.js, Next.js, TypeScript, Tailwind CSS, Socket.IO real-time chat, Video Call SDKs (WebRTC/Agora/ZegoCloud), Stripe & Razorpay payment gateways, MSG91 (WhatsApp & OTP), and server deployments via FileZilla & PuTTY.`;
}
