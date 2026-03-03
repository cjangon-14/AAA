import { useState } from "react";
import BookingPackageCard from "./Step2/BookingPackageCard";
import { attractions } from "~/data/attractions";

interface Package {
  id: string;
  name: string;
  label: string;
  price: number;
  description: string;
  image: string;
  badge?: string;
  badgeColor?: string;
  gradient?: string;
  inclusions: string[];
  choices: string[];
  quantity: number;
}

interface BookingStep2Props {
  onNext: () => void;
  onBack: () => void;
  selectedPackages: Package[];
  onPackagesChange: (packages: Package[]) => void;
}

export default function BookingStep2({
  onNext,
  onBack,
  selectedPackages,
  onPackagesChange,
}: BookingStep2Props) {
  const [packages, setPackages] = useState<Package[]>(
    attractions.map((attr) => ({
      id: attr.id,
      name: attr.name,
      label: attr.label,
      price: attr.base_amount,
      description: attr.description,
      image: attr.image_path,
      badge: attr.name,
      badgeColor: attr.badgeColor,
      gradient: attr.gradient,
      inclusions: attr.inclusions ?? [],
      choices: attr.choices ?? [],
      color: attr.color,
      quantity: 0,
    })),
  );

  const handleQuantityChange = (id: string, delta: number) => {
    const updated = packages.map((pkg) =>
      pkg.id === id
        ? { ...pkg, quantity: Math.max(0, pkg.quantity + delta) }
        : pkg,
    );
    setPackages(updated);
    onPackagesChange(updated.filter(p => p.quantity > 0));
  };

  return (
    <>
      <hr className="border-gray-200 mb-6" />

      {/* Package Selection Header */}
      <h2 className="text-2xl font-satoshi font-bold text-navy-dark mb-1">
        Package Selection
      </h2>
      <p className="text-sm font-satoshi text-gray-500 mb-6">
        Choose your preferred package and add-ons, and tailor it to match your
        booking needs.
      </p>

      {/* Packages List */}
      <div className="space-y-4 mb-8">
        {packages.map((pkg) => (
          <BookingPackageCard
            key={pkg.id}
            pkg={pkg}
            onQuantityChange={handleQuantityChange}
          />
        ))}
      </div>

      <hr className="border-gray-200 mb-6" />

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="border border-navy-dark/20 text-navy-dark font-satoshi font-bold px-8 py-2.5 rounded-lg hover:bg-gray-50 transition cursor-pointer"
        >
          Back
        </button>
        <button
          onClick={onNext}
          className="bg-sky-main hover:bg-sky-dark text-white font-satoshi font-bold px-8 py-2.5 rounded-lg transition cursor-pointer"
        >
          Next
        </button>
      </div>
    </>
  );
}
