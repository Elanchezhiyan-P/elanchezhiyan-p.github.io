import React from "react";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ServiceCardProps {
  id: string;
  index: number;
  icon: LucideIcon;
  title: string;
  description: string;
}

/** "What I Do" card: numbered, gradient accent bar and filled icon on hover. */
export const ServiceCard: React.FC<ServiceCardProps> = ({
  id,
  index,
  icon: Icon,
  title,
  description,
}) => (
  <Card
    data-particle-mask
    className="group relative overflow-hidden border-2 border-gray-200 dark:border-gray-800 rounded-2xl bg-white dark:bg-gray-900 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 theme-green:hover:border-green-500 focus-within:ring-4 focus-within:ring-blue-300 dark:focus-within:ring-blue-600"
    role="article"
    aria-labelledby={id}
  >
    {/* accent bar grows in on hover */}
    <span
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-blue-600 to-purple-600 theme-green:from-green-600 theme-green:to-emerald-600 transition-transform duration-500 group-hover:scale-x-100"
    />
    <span
      aria-hidden="true"
      className="absolute right-5 top-4 text-sm font-bold tabular-nums tracking-widest text-gray-300 dark:text-gray-700 transition-colors group-hover:text-blue-500 theme-green:group-hover:text-green-500"
    >
      {String(index).padStart(2, "0")}
    </span>
    <div className="flex flex-col items-center p-8 text-center">
      <div className="flex items-center justify-center w-20 h-20 mb-6 rounded-full border-2 border-blue-100 dark:border-blue-900/30 theme-green:border-green-100 theme-green:dark:border-green-900/30 bg-blue-50 dark:bg-blue-900/10 theme-green:bg-green-50 theme-green:dark:bg-green-900/10 transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-purple-600 theme-green:group-hover:from-green-600 theme-green:group-hover:to-emerald-600 group-hover:scale-110 group-hover:rotate-6">
        <Icon
          className="w-10 h-10 text-blue-600 theme-green:text-green-600 transition-colors duration-300 group-hover:text-white theme-green:group-hover:text-white"
          aria-hidden="true"
        />
      </div>
      <h3
        id={id}
        className="text-xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-blue-600 theme-green:group-hover:text-green-600 transition-colors"
      >
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
        {description}
      </p>
    </div>
  </Card>
);

export default ServiceCard;
