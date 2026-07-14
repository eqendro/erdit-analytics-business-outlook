import { serviceCategories } from "@/config/services";

const gbpFormatter = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

export function formatCurrency(value: number | null): string {
  return value === null ? "Not sure" : gbpFormatter.format(value);
}

export function formatPercentage(value: number | null, fractionDigits = 0): string {
  return value === null ? "Not sure" : `${value.toFixed(fractionDigits)}%`;
}

export function getServiceLabelById(id: string): string {
  for (const category of serviceCategories) {
    const service = category.services.find((item) => item.id === id);
    if (service) return service.label;
  }
  return id;
}

export function groupSelectedServicesByCategory(selectedIds: string[]) {
  return serviceCategories
    .map((category) => ({
      id: category.id,
      label: category.label,
      services: category.services.filter((service) => selectedIds.includes(service.id)),
    }))
    .filter((category) => category.services.length > 0);
}
