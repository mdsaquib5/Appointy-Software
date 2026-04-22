import Booking from "@/components/booking/Booking";
import { fetchProviderById } from "@/api/providerApi";
import { notFound } from "next/navigation";

export default async function BookingPage({ params }) {
    const { id } = await params;

    let doctor = null;
    try {
        doctor = await fetchProviderById(id);
    } catch (error) {
        console.error("Failed to fetch doctor:", error);
        return notFound();
    }

    if (!doctor) {
        return notFound();
    }

    return (
        <Booking doctor={doctor} />
    );
}