import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

interface FilterBarProps {
  query: string;
  setQuery: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  minPrice: string;
  setMinPrice: (value: string) => void;
  maxPrice: string;
  setMaxPrice: (value: string) => void;
  resultCount: number;
}

export default function FilterBar({
  query,
  setQuery,
  category,
  setCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  resultCount
}: FilterBarProps) {
  return (
    <section className="mb-6 space-y-4 bg-card p-6 rounded-lg border" aria-label="Filters">
      <div>
        <Label htmlFor="search">Search plants</Label>
        <Input
          id="search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., lavender, soothing, etc."
          className="mt-1"
        />
      </div>

      <div>
        <Label className="mb-2 block">Category</Label>
        <RadioGroup value={category} onValueChange={setCategory}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="all" id="all" />
            <Label htmlFor="all" className="font-normal cursor-pointer">All</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="aromatic" id="aromatic" />
            <Label htmlFor="aromatic" className="font-normal cursor-pointer">Aromatic</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="medicinal" id="medicinal" />
            <Label htmlFor="medicinal" className="font-normal cursor-pointer">Medicinal</Label>
          </div>
        </RadioGroup>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="min">Min price ($)</Label>
          <Input
            id="min"
            type="number"
            inputMode="decimal"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="0"
            className="mt-1"
          />
        </div>
        <div>
          <Label htmlFor="max">Max price ($)</Label>
          <Input
            id="max"
            type="number"
            inputMode="decimal"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="50"
            className="mt-1"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <span className="text-sm font-medium" aria-live="polite">
          Showing {resultCount} {resultCount === 1 ? 'result' : 'results'}
        </span>
      </div>
    </section>
  );
}
