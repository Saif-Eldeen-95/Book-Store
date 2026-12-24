export const money = (value) => `${value.toFixed(2)} EGP`;

export const date = (iso) => new Date(iso).toLocaleDateString("en-GB");
