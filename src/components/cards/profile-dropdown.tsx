import { useRef, useEffect, type RefObject } from "react";
import { Users, Zap, MessageSquare, MapPin, Lock, LogOut } from "lucide-react";

interface ProfileDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

export default function ProfileDropdown({
  isOpen,
  onClose,
  triggerRef,
}: ProfileDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
        const target = event.target as Node;

        if (triggerRef.current?.contains(target)) return;

        if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        onClose();
        }
    };

    const handleEscape = (event: KeyboardEvent) => {
        if (event.key === "Escape") onClose();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
        document.removeEventListener("pointerdown", handlePointerDown);
        document.removeEventListener("keydown", handleEscape);
    };
    }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  const menuItems = [
    { icon: Users, label: "Teams", onClick: () => console.log("Teams") },
    { icon: Zap, label: "Snagging", onClick: () => console.log("Snagging") },
    { icon: MessageSquare, label: "Feedback", onClick: () => console.log("Feedback") },
    { icon: MapPin, label: "Geo-Bucket", onClick: () => console.log("Geo-Bucket") },
    { icon: Lock, label: "Change password", onClick: () => console.log("Change password") },
  ];

  return (
    <div
      ref={dropdownRef}
      className="absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border py-2 z-50"
    >
      <div className="px-4 py-3 border-b">
        <div className="flex gap-3 items-center">
          <div className="bg-[#105B48] w-12 h-12 rounded-full flex items-center justify-center">
            <span className="text-white text-xl font-semibold">D</span>
          </div>
          <div className="min-w-0">
            <p className="font-semibold truncate">Dylan Frank</p>
            <p className="text-sm text-gray-500 truncate">dylan96@mail.com</p>
          </div>
        </div>
      </div>

      <div className="py-2">
        {menuItems.map((item, i) => (
          <button
            key={i}
            onClick={() => {
              item.onClick();
              onClose();
            }}
            className="w-full flex gap-3 px-4 py-2.5 hover:bg-gray-50"
          >
            <item.icon className="w-5 h-5 text-gray-600" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <div className="border-t pt-2">
        <button
          onClick={onClose}
          className="w-full flex gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );
}
