import { Filter, Flame, Gauge, Truck } from "lucide-react";
import { SUPPLY_STEPS } from "@/data/charcoal-data";

const STEP_ICONS = [Filter, Flame, Gauge, Truck];

export function SupplyStepsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
      {SUPPLY_STEPS.map((item, idx) => {
        const Icon = STEP_ICONS[idx] ?? Filter;
        return (
          <div
            key={item.step}
            className="border-t-2 border-[#007A00] pt-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold tracking-tight text-[#007A00]">
                  {item.step}
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0F7F0] text-[#005E00]">
                  <Icon className="w-4 h-4" strokeWidth={1.75} />
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#111518]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#4B5563] leading-relaxed">
                {item.summary}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E5E7EB]">
              <div className="text-xs font-medium text-[#4B5563]">
                Titik Kontrol
              </div>
              <div className="mt-1 text-xs font-semibold text-[#111518]">
                {item.checkpoint}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
