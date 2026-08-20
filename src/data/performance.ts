export interface PerformanceStat {
  id: string;
  value: string;
  unit: string;
  label: string;
  note: string;
}

export const performanceStats: PerformanceStat[] = [
  {
    id: "acceleration",
    value: "3.2",
    unit: "seconds",
    label: "0 — 100 km/h",
    note: "Launch control engaged, two occupants, dry surface.",
  },
  {
    id: "output",
    value: "612",
    unit: "horsepower",
    label: "Peak output",
    note: "Twin-turbo flat plane V8 delivering from 2 400 rpm.",
  },
  {
    id: "velocity",
    value: "330",
    unit: "km / h",
    label: "Terminal velocity",
    note: "Electronically unrestricted. Verified at Nardò.",
  },
];
