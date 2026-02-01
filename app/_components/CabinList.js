import { getCabins } from "@/app/_lib/data-service";
import CabinCard from "./CabinCard";

async function CabinList({ capacityFilter }) {
  const cabins = await getCabins();

  if (!cabins.length) return null;

  let displayCabins;
  if (capacityFilter === "all") displayCabins = cabins;
  if (capacityFilter === "small")
    displayCabins = cabins.filter((cabin) => cabin.maxCapacity <= 3);
  if (capacityFilter === "medium")
    displayCabins = cabins.filter(
      (cabin) => cabin.maxCapacity >= 4 && cabin.maxCapacity <= 7,
    );
  if (capacityFilter === "large")
    displayCabins = cabins.filter((cabin) => cabin.maxCapacity >= 8);

  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
      {displayCabins.map((cabin) => (
        <CabinCard key={cabin.id} cabin={cabin} />
      ))}
    </div>
  );
}

export default CabinList;
