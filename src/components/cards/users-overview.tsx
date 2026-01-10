import RightArrow from "@/assets/rightArrow.svg";
import profile from "@/assets/profile.svg";
export default function UsersOverview() {
  return (
    <div className="w-full max-w-4xl space-y-4 sm:space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="bg-gray-50 px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center shrink-0">
                <img src={profile} alt="profile" className="w-6 h-6" />
              </div>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                Users Overview
              </h2>
            </div>
            <button className=" cursor-pointer flex items-center gap-1 text-indigo-600 hover:text-indigo-700 font-medium text-sm transition-colors">
              <span className="hidden sm:inline">View all</span>
              <img src={RightArrow} alt="right arrow" className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
        <div className="px-4 sm:px-6 py-6 sm:py-8">
          <div className="grid grid-cols-3 gap-4 sm:gap-8">
            <div>
              <p className="text-[14px] font-medium sm:text-sm text-[#525252] mb-1 sm:mb-2">
                Total
              </p>
              <p className="text-2xl sm:text-3xl font-semibold text-gray-900">
                20.7k
              </p>
            </div>
            <div>
              <p className="text-[14px] font-medium sm:text-sm text-[#525252] mb-1 sm:mb-2">
                Riders
              </p>
              <p className="text-2xl sm:text-3xl font-semibold  text-gray-900">
                8.5k
              </p>
            </div>
            <div>
              <p className="text-[14px] font-medium sm:text-sm text-[#525252] mb-1 sm:mb-2">
                Subscribers
              </p>
              <p className="text-2xl sm:text-3xl font-semibold  text-gray-900">
                7.5k
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
