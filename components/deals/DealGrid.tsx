import { Deal } from "@/types";
import DealCard from "./DealCard";

interface DealGridProps {
  deals: Deal[];
  columns?: 2 | 3;
}

export default function DealGrid({ deals, columns = 3 }: DealGridProps) {
  const gridCols = columns === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3";

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 ${gridCols} gap-8`}>
      {deals.map((deal, index) => (
        <DealCard key={deal.id} deal={deal} index={index} />
      ))}
    </div>
  );
}
