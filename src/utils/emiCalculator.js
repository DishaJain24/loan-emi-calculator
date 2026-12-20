export const calculateEMI = (principal, annualRate, months) => {
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    return principal / months;
  }

  const factor = Math.pow(1 + monthlyRate, months);

  return (
    (principal * monthlyRate * factor) /
    (factor - 1)
  );
};