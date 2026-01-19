import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface Account {
  id: string;
  platform: string;
  platformType: string;
  createdDate: string;
  ageInMonths: number;
  emailIncluded: boolean;
  orderHistory: string;
  price: number;
  rating: number;
  verified: boolean;
  featured?: boolean;
  description?: string;
}

interface AdminAccountFormProps {
  account?: Account;
  onSave: (account: Account) => void;
  onClose: () => void;
}

export function AdminAccountForm({ account, onSave, onClose }: AdminAccountFormProps) {
  const [formData, setFormData] = useState<Account>(
    account || {
      id: `account-${Date.now()}`,
      platform: "",
      platformType: "amazon-buyer",
      createdDate: "",
      ageInMonths: 0,
      emailIncluded: true,
      orderHistory: "",
      price: 0,
      rating: 5,
      verified: true,
      featured: false,
      description: "",
    }
  );

  useEffect(() => {
    if (account) {
      setFormData(account);
    }
  }, [account]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (field: keyof Account, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-white/10 bg-[#0a0a0a] p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            {account ? "Edit Account" : "Add New Account"}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Platform */}
            <div className="space-y-2">
              <Label htmlFor="platform" className="text-gray-300">
                Platform Name
              </Label>
              <Input
                id="platform"
                value={formData.platform}
                onChange={(e) => handleChange("platform", e.target.value)}
                className="border-white/10 bg-white/5 text-white"
                placeholder="e.g., Amazon Buyer"
                required
              />
            </div>

            {/* Platform Type */}
            <div className="space-y-2">
              <Label htmlFor="platformType" className="text-gray-300">
                Platform Type
              </Label>
              <Select
                value={formData.platformType}
                onValueChange={(value) => handleChange("platformType", value)}
              >
                <SelectTrigger className="border-white/10 bg-white/5 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="amazon-buyer">Amazon Buyer</SelectItem>
                  <SelectItem value="amazon-seller">Amazon Seller</SelectItem>
                  <SelectItem value="ebay">eBay</SelectItem>
                  <SelectItem value="etsy">Etsy</SelectItem>
                  <SelectItem value="shopify">Shopify</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Created Date */}
            <div className="space-y-2">
              <Label htmlFor="createdDate" className="text-gray-300">
                Created Date
              </Label>
              <Input
                id="createdDate"
                value={formData.createdDate}
                onChange={(e) => handleChange("createdDate", e.target.value)}
                className="border-white/10 bg-white/5 text-white"
                placeholder="e.g., March 2022"
                required
              />
            </div>

            {/* Age in Months */}
            <div className="space-y-2">
              <Label htmlFor="ageInMonths" className="text-gray-300">
                Age in Months
              </Label>
              <Input
                id="ageInMonths"
                type="number"
                value={formData.ageInMonths}
                onChange={(e) => handleChange("ageInMonths", parseInt(e.target.value))}
                className="border-white/10 bg-white/5 text-white"
                required
              />
            </div>

            {/* Order History */}
            <div className="space-y-2">
              <Label htmlFor="orderHistory" className="text-gray-300">
                Order History
              </Label>
              <Input
                id="orderHistory"
                value={formData.orderHistory}
                onChange={(e) => handleChange("orderHistory", e.target.value)}
                className="border-white/10 bg-white/5 text-white"
                placeholder="e.g., 127 Orders or Fresh Account"
                required
              />
            </div>

            {/* Price */}
            <div className="space-y-2">
              <Label htmlFor="price" className="text-gray-300">
                Price ($)
              </Label>
              <Input
                id="price"
                type="number"
                value={formData.price}
                onChange={(e) => handleChange("price", parseFloat(e.target.value))}
                className="border-white/10 bg-white/5 text-white"
                required
              />
            </div>

            {/* Rating */}
            <div className="space-y-2">
              <Label htmlFor="rating" className="text-gray-300">
                Rating (1-5)
              </Label>
              <Input
                id="rating"
                type="number"
                min="1"
                max="5"
                step="0.1"
                value={formData.rating}
                onChange={(e) => handleChange("rating", parseFloat(e.target.value))}
                className="border-white/10 bg-white/5 text-white"
                required
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-gray-300">
              Description
            </Label>
            <textarea
              id="description"
              value={formData.description || ""}
              onChange={(e) => handleChange("description", e.target.value)}
              className="min-h-[100px] w-full rounded-lg border border-white/10 bg-white/5 p-3 text-white"
              placeholder="Account description..."
            />
          </div>

          {/* Checkboxes */}
          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.emailIncluded}
                onChange={(e) => handleChange("emailIncluded", e.target.checked)}
                className="h-4 w-4 rounded border-white/10"
              />
              <span className="text-sm text-gray-300">Email Included</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.verified}
                onChange={(e) => handleChange("verified", e.target.checked)}
                className="h-4 w-4 rounded border-white/10"
              />
              <span className="text-sm text-gray-300">Verified</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.featured || false}
                onChange={(e) => handleChange("featured", e.target.checked)}
                className="h-4 w-4 rounded border-white/10"
              />
              <span className="text-sm text-gray-300">Featured</span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 border-t border-white/10 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-white/10 bg-white/5 text-white hover:bg-white/10"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-emerald-500 to-blue-600 text-white hover:from-emerald-600 hover:to-blue-700"
            >
              {account ? "Update Account" : "Add Account"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
