import { Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FilterSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}

const TRIGGER =
  "h-auto min-h-12 gap-2 rounded-xl [&>span]:line-clamp-2 border-blue-200 theme-green:border-green-200 bg-white px-3 font-medium shadow-sm transition-colors hover:border-blue-400 theme-green:hover:border-green-400 focus:ring-blue-500 theme-green:focus:ring-green-500 dark:border-blue-900 theme-green:dark:border-green-900 dark:bg-gray-900 [&>span]:flex-1 [&>span]:text-left";
const CONTENT =
  "max-h-[50vh] w-[var(--radix-select-trigger-width)] rounded-xl border-blue-100 theme-green:border-green-100 bg-white p-1 shadow-xl dark:border-blue-900 theme-green:dark:border-green-900 dark:bg-gray-900";
const ITEM =
  "my-0.5 rounded-lg py-3 font-medium focus:bg-blue-50 theme-green:focus:bg-green-50 focus:text-blue-700 theme-green:focus:text-green-700 data-[state=checked]:bg-blue-50 theme-green:data-[state=checked]:bg-green-50 data-[state=checked]:text-blue-700 theme-green:data-[state=checked]:text-green-700 dark:focus:bg-blue-950 theme-green:dark:focus:bg-green-950 dark:focus:text-blue-200 theme-green:dark:focus:text-green-200 dark:data-[state=checked]:bg-blue-950 theme-green:dark:data-[state=checked]:bg-green-950 dark:data-[state=checked]:text-blue-200 theme-green:dark:data-[state=checked]:text-green-200";

/** Mobile filter dropdown shared by the Projects and Services pages. */
export const FilterSelect = ({ label, value, onChange, options }: FilterSelectProps) => (
  <div className="space-y-2 sm:hidden">
    <span className="block text-sm font-semibold text-gray-700 dark:text-gray-200">{label}</span>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className={TRIGGER}>
        <Filter className="h-4 w-4 shrink-0 text-blue-600 theme-green:text-green-700 dark:text-blue-400 theme-green:dark:text-green-400" />
        {/* Explicit text, so the choice is also in the prerendered HTML. */}
        <SelectValue>{options.find((o) => o.value === value)?.label}</SelectValue>
      </SelectTrigger>
      <SelectContent position="popper" sideOffset={6} className={CONTENT}>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value} className={ITEM}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);
