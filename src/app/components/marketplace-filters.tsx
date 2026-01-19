import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Slider } from "./ui/slider";
import { Separator } from "./ui/separator";

interface MarketplaceFiltersProps {
  platforms: string[];
  platformTypes: { value: string; label: string }[];
}

export function MarketplaceFilters({ platforms, platformTypes }: MarketplaceFiltersProps) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur">
      <h3 className="mb-4 font-semibold text-white">Filters</h3>

      {/* Platform */}
      <div className="mb-6">
        <Label className="mb-3 text-gray-300">Platform</Label>
        <div className="space-y-2.5">
          {platforms.map((platform) => (
            <div key={platform} className="flex items-center space-x-2">
              <Checkbox id={platform.toLowerCase().replace(" ", "-")} />
              <label
                htmlFor={platform.toLowerCase().replace(" ", "-")}
                className="cursor-pointer text-sm text-gray-400 hover:text-white"
              >
                {platform}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator className="my-6 bg-white/10" />

      {/* Account Type */}
      <div className="mb-6">
        <Label className="mb-3 text-gray-300">Account Type</Label>
        <div className="space-y-2.5">
          {platformTypes.map(({ value, label }) => (
            <div key={value} className="flex items-center space-x-2">
              <Checkbox id={`type-${value}`} />
              <label
                htmlFor={`type-${value}`}
                className="cursor-pointer text-sm text-gray-400 hover:text-white"
              >
                {label}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator className="my-6 bg-white/10" />

      {/* Account Age */}
      <div className="mb-6">
        <Label className="mb-3 text-gray-300">Account Age (Minimum)</Label>
        <div className="space-y-2.5">
          {[
            { label: "6+ Months", value: "6m" },
            { label: "1+ Year", value: "1y" },
            { label: "2+ Years", value: "2y" },
            { label: "3+ Years", value: "3y" },
          ].map((age) => (
            <div key={age.value} className="flex items-center space-x-2">
              <Checkbox id={`age-${age.value}`} />
              <label
                htmlFor={`age-${age.value}`}
                className="cursor-pointer text-sm text-gray-400 hover:text-white"
              >
                {age.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator className="my-6 bg-white/10" />

      {/* Country / Region */}
      <div className="mb-6">
        <Label className="mb-3 text-gray-300">Country / Region</Label>
        <div className="space-y-2.5">
          {["United States", "United Kingdom", "Germany", "Canada", "Australia"].map((country) => (
            <div key={country} className="flex items-center space-x-2">
              <Checkbox id={`country-${country.toLowerCase().replace(" ", "-")}`} />
              <label
                htmlFor={`country-${country.toLowerCase().replace(" ", "-")}`}
                className="cursor-pointer text-sm text-gray-400 hover:text-white"
              >
                {country}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator className="my-6 bg-white/10" />

      {/* Price Range */}
      <div className="mb-6">
        <Label className="mb-3 text-gray-300">Price Range</Label>
        <div className="px-2">
          <Slider
            defaultValue={[500, 3000]}
            max={5000}
            min={0}
            step={100}
            className="mb-4"
          />
          <div className="flex items-center justify-between text-sm text-gray-400">
            <span>$500</span>
            <span>$3,000</span>
          </div>
        </div>
      </div>

      <Separator className="my-6 bg-white/10" />

      {/* Risk Level */}
      <div className="mb-6">
        <Label className="mb-3 text-gray-300">Risk Level</Label>
        <div className="space-y-2.5">
          {[
            { label: "Low Risk", color: "emerald" },
            { label: "Medium Risk", color: "yellow" },
          ].map((risk) => (
            <div key={risk.label} className="flex items-center space-x-2">
              <Checkbox id={`risk-${risk.label.toLowerCase().replace(" ", "-")}`} />
              <label
                htmlFor={`risk-${risk.label.toLowerCase().replace(" ", "-")}`}
                className="cursor-pointer text-sm text-gray-400 hover:text-white"
              >
                {risk.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator className="my-6 bg-white/10" />

      {/* Verification Status */}
      <div className="mb-4">
        <Label className="mb-3 text-gray-300">Verification Status</Label>
        <div className="space-y-2.5">
          <div className="flex items-center space-x-2">
            <Checkbox id="verified" defaultChecked />
            <label htmlFor="verified" className="cursor-pointer text-sm text-gray-400 hover:text-white">
              Verified Only
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
