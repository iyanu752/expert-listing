import ListingOverview from "@/components/cards/listing-overview";
import UsersOverview from "@/components/cards/users-overview";
import FeaturedListings from "@/components/cards/featured-listings";
import SalesDashboard from "@/components/cards/salesDashboard/salesDashboard";
export default function Dashboard() {
  return (
 <div className="min-h-screen bg-gray-50 p-4 lg:p-6">
      <div className="lg:px-19.5 ">
        <h1 className="font-semibold text-[20px] pt-3 pb-4 ">Welcome, Dylan</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-center">
          <div className="lg:col-span-2">
            <SalesDashboard />
          </div>
          <div className="flex  flex-col gap-5">
            <ListingOverview />
            <UsersOverview />
          </div>
        </div>
        <div className="py-5">
        <FeaturedListings/>
        </div>
         
      </div>
    </div>
  );
}
