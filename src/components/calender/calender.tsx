import { useState, useEffect, type CSSProperties } from "react";
import { ChevronLeft, X } from "lucide-react";
import arrowRight from "@/assets/arrow-right.svg";
import arrowLeft from "@/assets/arrow-left.svg";

interface CalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export default function CalendarModal({
  isOpen,
  onClose,
  triggerRef,
}: CalendarModalProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2023, 10, 16));
  const [position, setPosition] = useState<CSSProperties>({});

  useEffect(() => {
    if (!isOpen || !triggerRef?.current) return;

    const updatePosition = () => {
      if (!triggerRef.current) return;

      const rect = triggerRef.current.getBoundingClientRect();
      const isMobile = window.innerWidth < 1024;

      if (isMobile) {
        setPosition({
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        });
      } else {
        setPosition({
          position: "fixed",
          top: `${rect.bottom + 14}px`,
          right: "0px",
        });
      }
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);

    return () => window.removeEventListener("resize", updatePosition);
  }, [isOpen, triggerRef]);

  if (!isOpen) return null;

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THURS", "FRI", "SAT"];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        day: prevMonthLastDay - i,
        isCurrentMonth: false,
        isToday: false,
      });
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const isToday = i === 16 && month === 10 && year === 2023;
      days.push({
        day: i,
        isCurrentMonth: true,
        isToday,
      });
    }

    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        day: i,
        isCurrentMonth: false,
        isToday: false,
      });
    }

    return days;
  };

  const handlePrevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1)
    );
  };

  const days = getDaysInMonth(currentDate);

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-40 lg:bg-transparent"
        onClick={onClose}
      />

      <div
        style={position}
        className="bg-[#1a1a1a] shadow-2xl z-50 w-[90vw] max-w-md lg:w-100 lg:max-h-206.75"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="lg text-white hover:text-gray-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-white text-lg font-semibold">Calendar</h2>
          </div>
          <button onClick={onClose} className="text-white hover:text-gray-300">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center justify-between px-6 py-4">
          <button
            onClick={handlePrevMonth}
            className="text-white hover:text-gray-300"
          >
            <img src={arrowLeft} alt="arrow left" className="w-6 h-6" />
          </button>
          <h3 className="text-white text-base font-semibold">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h3>
          <button
            onClick={handleNextMonth}
            className="text-white hover:text-gray-300"
          >
            <img src={arrowRight} alt="arrow right" className="w-6 h-6" />
          </button>
        </div>

        <div className="px-4 pb-4">
          <div className="grid grid-cols-7 gap-0 mb-0">
            {daysOfWeek.map((day) => (
              <div
                key={day}
                className="text-gray-500 text-xs text-center py-2 font-medium border border-gray-700"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-0">
            {days.map((dayObj, index) => (
              <button
                key={index}
                className={`
                  h-20 flex items-start justify-start p-2 border border-gray-700
                  text-xs transition-colors relative
                  ${
                    dayObj.isCurrentMonth
                      ? "text-white hover:bg-gray-700"
                      : "text-gray-600"
                  }
                `}
              >
                <span
                  className={`
                  w-5 h-5 flex items-center justify-center rounded-full
                  ${
                    dayObj.isToday
                      ? "bg-blue-600 hover:bg-blue-700 font-semibold"
                      : ""
                  }
                `}
                >
                  {dayObj.day}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
