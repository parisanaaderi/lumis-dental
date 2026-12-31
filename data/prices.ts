export type PriceItem = { name: string; price: number | null; note?: string };
export const prices: PriceItem[] = [
  { name: 'Ips', price: 8640000 }, { name: 'Zirconia emax', price: 5160000 },
  { name: 'Implant (Zirconia)', price: 4200000 }, { name: 'Implant (screwtype)', price: 4200000 },
  { name: 'Implant (pfm)', price: 3840000 }, { name: 'Customized Abutment', price: 3480000 },
  { name: 'Zirconia', price: 3120000 }, { name: 'pfm', price: 3000000 },
  { name: 'Npg post', price: 1920000 }, { name: 'Jig', price: 480000 },
  { name: 'Temp', price: 420000 }, { name: 'Denture', price: 8640000 },
  { name: 'Partial', price: 7800000 }, { name: 'Flexible', price: 13200000 },
  { name: 'Over denture', price: 31200000 }, { name: 'Chrome cobalt', price: 13200000 },
  { name: 'Hybrid over denture', price: 30000000 }, { name: 'Soft night guard', price: 3600000 },
  { name: 'Rebase', price: 6600000 }, { name: 'Reline', price: 5640000 },
  { name: 'Repair', price: null, note: 'انجام نمی‌شود' }, { name: 'Bleaching tray', price: 3600000 },
];