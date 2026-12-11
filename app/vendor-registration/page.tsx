import type { Metadata } from "next";
import VendorRegistrationForm from "@/components/vendor/VendorRegistrationForm";

export const metadata: Metadata = {
  title: "Industrial Partner Registration | Blinzone",
  description:
    "Register your industrial business with Blinzone to connect with factory construction, setup, and facility service projects.",
};

export default function VendorRegistrationPage() {
  return <VendorRegistrationForm />;
}
