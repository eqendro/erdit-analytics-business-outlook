export type ForecastFormData = {
  totalRevenue: number | null;
  recurringRevenue: number | null;
  currentMRR: number | null;
  recurringCustomers: number | null;
  topFiveConcentration: number | null;
  concentrationUnknown: boolean;
  selectedServices: string[];
  primaryRevenueSource: string;
  strategicSalesFocus: string;
  grossProfitMargin: number | null;
  ebitdaMargin: number | null;
  annualDepreciation: number | null;
  depreciationUnknown: boolean;
};

export const initialForecastFormData: ForecastFormData = {
  totalRevenue: null,
  recurringRevenue: null,
  currentMRR: null,
  recurringCustomers: null,
  topFiveConcentration: null,
  concentrationUnknown: false,
  selectedServices: [],
  primaryRevenueSource: "",
  strategicSalesFocus: "",
  grossProfitMargin: null,
  ebitdaMargin: null,
  annualDepreciation: null,
  depreciationUnknown: false,
};
