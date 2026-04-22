import { google } from "googleapis";

const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
);

oauth2Client.setCredentials({
    refresh_token: process.env.GOOGLE_REFRESH_TOKEN,
});

const calendar = google.calendar({ version: "v3", auth: oauth2Client });

export const createCalendarEvent = async (booking) => {
    try {
        const startDateTime = new Date(booking.selectedDate);
        const [hours, minutes] = booking.selectedSlot.split(":");
        startDateTime.setHours(parseInt(hours), parseInt(minutes), 0);

        const endDateTime = new Date(startDateTime);
        endDateTime.setHours(endDateTime.getHours() + 1);

        const event = {
            summary: `Appointment: ${booking.userName}`,
            description: `Seats: ${booking.seats}. Purpose: ${booking.purpose}`,
            start: {
                dateTime: startDateTime.toISOString(),
                timeZone: "Asia/Kolkata",
            },
            end: {
                dateTime: endDateTime.toISOString(),
                timeZone: "Asia/Kolkata",
            },
            attendees: [{ email: booking.userEmail }],
            conferenceData: {
                createRequest: {
                    requestId: `booking-${booking._id}`,
                    conferenceSolutionKey: { type: "hangoutsMeet" },
                },
            },
        };

        const response = await calendar.events.insert({
            calendarId: "primary",
            resource: event,
            conferenceDataVersion: 1,
        });

        return response.data.hangoutLink;
    } catch (error) {
        console.error("Google Calendar Error:", error);
        throw error;
    }
};
