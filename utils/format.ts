export const formatPrice = (value: number) =>
  value.toLocaleString('pt-PT', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  });

export const formatMileage = (value: number) =>
  `${value.toLocaleString('pt-PT')} km`;
