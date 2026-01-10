import TrendUp from "@/assets/trend-up.svg";
import alignBottom from "@/assets/align-bottom.svg";
import settings from "@/assets/setting-4.svg";
import Calendar from "@/assets/calendar.svg";
import { X } from "lucide-react";

interface BudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BudgetModal({ isOpen, onClose }: BudgetModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="relative h-60 bg-[#0C2841]  px-6.5 overflow-hidden">
          <div className="relative mt-6.5  h-64 bg-[#0A1F33] rounded-xl">
          
            <div className="absolute left-1/2 max-w-95 top-20 -translate-x-1/2 -translate-y-1/2">
                <img src={Calendar} alt="Calendar" className="h-20 w-20" />
            </div>
          </div>

          <div className="absolute top-6 left-12 h-24 w-24 rounded-full bg-blue-400/20 blur-2xl" />
          <div className="absolute top-10 right-10 h-32 w-32 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="absolute bottom-6 left-20 h-28 w-28 rounded-full bg-blue-500/20 blur-2xl" />

          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-20 text-white/80 hover:text-white"
          >
            <X size={20} />
          </button>

          <div className="relative z-10 flex h-full items-center justify-center">
            <div className="rounded-2xl border border-white/30 bg-white/10 p-4 backdrop-blur-md">
              <img src={Calendar} alt="Calendar" className="h-7 w-7" />
            </div>
          </div>
        </div>
        <div className="relative -mt-10  bg-white px-6 py-6">
          <div className="space-y-5">
      
            <div className="flex gap-3">
              <img src={settings} className="h-6 w-6 mt-1" />
              <div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Set up annual budgets by account category
                </h3>
                <p className="text-xs text-gray-600">
                  Allocate funds across income and expense lines with full
                  visibility.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <img src={TrendUp} className="h-6 w-6 mt-1" />
              <div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Track actuals vs budget in real time
                </h3>
                <p className="text-xs text-gray-600">
                  See how your community is performing against plan, month by
                  month.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <img src={alignBottom} className="h-6 w-6 mt-1" />
              <div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Adjust figures and forecast with ease
                </h3>
                <p className="text-xs text-gray-600">
                  Edit amounts, apply percentage changes, or roll forward last
                  year’s data — all in one place.
                </p>
              </div>
            </div>
          </div>

          <button className="mt-6 w-full rounded-full bg-gray-900 py-3 text-sm font-semibold text-white hover:bg-gray-800 transition">
            Create Budget
          </button>
        </div>
      </div>
    </div>
  );
}
