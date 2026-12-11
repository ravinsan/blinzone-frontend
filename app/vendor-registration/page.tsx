import type { Metadata } from "next";
import VendorRegistrationForm from "@/components/vendor/VendorRegistrationForm";

export const metadata: Metadata = {
  title: "Vendor Registration | Blinzone",
  description:
    "Register your business with Blinzone and connect with customers in your area.",
};

export default function VendorRegistrationPage() {
  return <VendorRegistrationForm />;
}
