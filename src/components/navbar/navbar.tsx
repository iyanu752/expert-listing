import { useState, useRef } from "react";
import expertListingLogo from "@/assets/expertListingLogo.svg";
import expertListingLogoMobile from "@/assets/expertListingLogoMobile.svg";
import Calculator from "@/assets/calculator.svg";
import Calender from "@/assets/calendar.svg";
import Payout from "@/assets/Payout Center.svg";
import MarketPlace from "@/assets/Marketplace.svg";
import ActivityLog from "@/assets/Activity Log.svg";
import { Menu, X } from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

import BudgetModal from "@/components/modals/budget-modal";
import CalendarModal from "@/components/calender/calender";
import ProfileDropdown from "@/components/cards/profile-dropdown";

interface NavItem {
  icon: string;
  alt: string;
  label: string;
  onClick?: () => void;
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [budgetModalOpen, setBudgetModalOpen] = useState(false);
  const [calendarModalOpen, setCalendarModalOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [hoverOpen, setHoverOpen] = useState(false);

  const desktopProfileRef = useRef<HTMLButtonElement | null>(null);
  const mobileProfileRef = useRef<HTMLButtonElement | null>(null);
  const calendarButtonRef = useRef<HTMLButtonElement | null>(null);

  const navItems: NavItem[] = [
    {
      icon: Calculator,
      alt: "Calculator",
      label: "Budgeting",
      onClick: () => setBudgetModalOpen(true),
    },
    { 
      icon: Calender, 
      alt: "Calendar", 
      label: "Calendar",
      onClick: () => setCalendarModalOpen(true),
    },
    { icon: ActivityLog, alt: "Activity Log", label: "Search Activity" },
    { icon: Payout, alt: "Payout Center", label: "Payout Center" },
    { icon: MarketPlace, alt: "Marketplace", label: "Marketplace" },
  ];

  return (
    <>
     <nav className="h-20.5 bg-[#105B48] w-full flex items-center justify-between lg:px-20.5 px-4 relative z-50 sticky top-0">
        <div>
          <img src={expertListingLogo} className="hidden lg:block" />
          <img src={expertListingLogoMobile} className="lg:hidden h-8" />
        </div>

        <div className="hidden lg:flex items-center gap-6">
          {navItems.map((item, index) => (
            <Tooltip key={index}>
              <TooltipTrigger asChild>
                <button
                  ref={index === 1 ? calendarButtonRef : null}
                  onClick={item.onClick}
                  className="cursor-pointer transition-transform duration-300 ease-out hover:translate-x-0.5 hover:translate-y-0.5"
                >
                  <img src={item.icon} className="w-9 h-9" />
                </button>
              </TooltipTrigger>
              <TooltipContent>{item.label}</TooltipContent>
            </Tooltip>
          ))}
          <div className="relative">
            <HoverCard
              open={profileDropdownOpen ? false : hoverOpen}
              onOpenChange={(open) => {
                if (profileDropdownOpen) return;
                setHoverOpen(open);
              }}
              openDelay={150}
              closeDelay={150}
            >
              <HoverCardTrigger asChild>
                <button
                  ref={desktopProfileRef}
                  onClick={() => {
                    setHoverOpen(false);
                    setProfileDropdownOpen((prev) => !prev);
                  }}
                  className="
                    bg-white w-10 h-10 rounded-full
                    flex items-center justify-center
                    hover:ring-4 hover:ring-white
                  "
                >
                  <span className="text-[#105B48] text-xl font-medium">D</span>
                </button>
              </HoverCardTrigger>

              <HoverCardContent
                align="end"
                sideOffset={8}
                className="w-56 py-3"
              >
                <p className="font-semibold">Dylan Frank</p>
                <p className="text-sm text-gray-500">dylanfran96@gmail.com</p>
              </HoverCardContent>
            </HoverCard>

            <ProfileDropdown
              isOpen={profileDropdownOpen}
              onClose={() => setProfileDropdownOpen(false)}
              triggerRef={desktopProfileRef}
            />
          </div>
        </div>

        <div className="flex lg:hidden items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen((p) => !p)}
            className="text-white"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>

          <div className="relative">
            <button
              ref={mobileProfileRef}
              onClick={() => setProfileDropdownOpen((prev) => !prev)}
              className="bg-white w-9 h-9 rounded-full flex items-center justify-center"
            >
              <span className="text-[#105B48] font-medium">D</span>
            </button>

            <ProfileDropdown
              isOpen={profileDropdownOpen}
              onClose={() => setProfileDropdownOpen(false)}
              triggerRef={mobileProfileRef}
            />
          </div>
        </div>
      </nav>

    {mobileMenuOpen && (
        <div className="lg:hidden bg-[#105B48] p-4 space-y-2 sticky top-20.5 z-40">
            {navItems.map((item, i) => (
            <button
                key={i}
                className="w-full flex gap-4 text-white p-3"
                onClick={() => {
                setMobileMenuOpen(false);
                item.onClick?.();
                }}
            >
                <img src={item.icon} className="w-6 h-6" />
                {item.label}
            </button>
            ))}
        </div>
        )}

      <BudgetModal
        isOpen={budgetModalOpen}
        onClose={() => setBudgetModalOpen(false)}
      />
      
      <CalendarModal
        isOpen={calendarModalOpen}
        onClose={() => setCalendarModalOpen(false)}
        triggerRef={calendarButtonRef}
      />
    </>
  );
}