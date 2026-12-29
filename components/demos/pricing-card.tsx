import { PlanCard } from "@/components/ui/plan-card";

export default function PricingCardDemo() {
  return (
    <PlanCard
      name="Pro"
      text="For apps with real traffic."
      price={49}
      action="Choose Pro"
      to="#main"
      features={["Unlimited databases", "Daily backups"]}
      popular
    />
  );
}
