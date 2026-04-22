import eventBus from "../utils/eventBus.js";
import Booking from "../models/bookingSchema.js";
import { createCalendarEvent } from "../utils/googleCalendar.js";
import { sendEmail } from "../utils/email.js";

const processNotifications = async (booking) => {
  try {
    let meetLink = booking.meetingLink;
    try {
      if (!meetLink) {
        meetLink = await createCalendarEvent(booking);
        if (meetLink) {
          await Booking.findByIdAndUpdate(booking._id, { meetingLink: meetLink });
        }
      }
    } catch (calendarError) {
      console.error("[CALENDAR ERROR]", calendarError.message);
    }

    const formattedDate = new Date(booking.selectedDate).toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    const emailHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Booking Confirmed – Appointy</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'Montserrat', 'Segoe UI', Arial, sans-serif;
      background-color: #f8fafc;
      color: #1e293b;
      -webkit-font-smoothing: antialiased;
    }

    .wrapper {
      max-width: 600px;
      margin: 40px auto;
      background: #ffffff;
      border-radius: 20px;
      overflow: hidden;
      border: 1px solid #e2e8f0;
      box-shadow: 0 10px 40px rgba(0,0,0,0.06);
    }

    .header {
      background: #000000;
      padding: 32px 40px;
      text-align: center;
    }

    .logo {
      font-family: 'Montserrat', Arial, sans-serif;
      font-size: 26px;
      font-weight: 800;
      color: #ffffff;
      letter-spacing: -0.5px;
    }

    .logo span { color: #2563eb; }

    .header-tagline {
      font-size: 13px;
      color: rgba(255,255,255,0.5);
      margin-top: 6px;
      font-weight: 500;
    }

    .body {
      padding: 40px;
    }

    .success-badge {
      display: inline-block;
      background: #dcfce7;
      color: #16a34a;
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      padding: 4px 14px;
      border-radius: 20px;
      margin-bottom: 20px;
    }

    .title {
      font-size: 24px;
      font-weight: 800;
      color: #1e293b;
      margin-bottom: 12px;
      line-height: 1.3;
    }

    .subtitle {
      font-size: 15px;
      color: #64748b;
      line-height: 1.6;
      margin-bottom: 32px;
    }

    .info-card {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 14px;
      padding: 24px;
      margin-bottom: 32px;
    }

    .info-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 0;
      border-bottom: 1px solid #f1f5f9;
      font-size: 14px;
    }

    .info-row:last-child { border-bottom: none; }

    .info-label {
      font-weight: 600;
      color: #94a3b8;
      text-transform: uppercase;
      font-size: 11px;
      letter-spacing: 0.5px;
    }

    .info-value {
      font-weight: 700;
      color: #1e293b;
      font-size: 14px;
    }

    .info-value.amount { color: #10b981; font-size: 16px; }

    .cta-btn {
      display: block;
      width: 100%;
      text-align: center;
      background: #2563eb;
      color: #ffffff;
      font-family: 'Montserrat', Arial, sans-serif;
      font-size: 15px;
      font-weight: 700;
      padding: 16px 24px;
      border-radius: 12px;
      text-decoration: none;
      margin-bottom: 16px;
    }

    .cta-secondary {
      display: block;
      text-align: center;
      font-size: 13px;
      color: #64748b;
      margin-top: 16px;
    }

    .footer {
      background: #f8fafc;
      border-top: 1px solid #f1f5f9;
      padding: 24px 40px;
      text-align: center;
    }

    .footer p {
      font-size: 12px;
      color: #94a3b8;
      line-height: 1.6;
    }

    .footer a { color: #2563eb; text-decoration: none; font-weight: 600; }
  </style>
</head>
<body>
  <div class="wrapper">

    <!-- Header -->
    <div class="header">
      <div class="logo">Appoint<span>y</span></div>
      <p class="header-tagline">Smart Appointment Booking</p>
    </div>

    <!-- Body -->
    <div class="body">
      <div class="success-badge">&#10003; Booking Confirmed</div>
      <h1 class="title">You're all set, ${booking.userName}!</h1>
      <p class="subtitle">
        Your appointment has been successfully scheduled. Here are your booking details below.
      </p>

      <!-- Booking Info Card -->
      <div class="info-card">
        <div class="info-row">
          <span class="info-label">Date</span>
          <span class="info-value">${formattedDate}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Time</span>
          <span class="info-value">${booking.selectedSlot}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Seats</span>
          <span class="info-value">${booking.seats} ${booking.seats > 1 ? 'Seats' : 'Seat'}</span>
        </div>
        ${booking.purpose ? `
        <div class="info-row">
          <span class="info-label">Purpose</span>
          <span class="info-value">${booking.purpose}</span>
        </div>` : ''}
        <div class="info-row">
          <span class="info-label">Total Amount</span>
          <span class="info-value amount">&#8377;${booking.totalAmount || 0}</span>
        </div>
      </div>

      <!-- CTA -->
      ${meetLink
        ? `<a href="${meetLink}" class="cta-btn">&#x1F4F9; Join Google Meet</a>`
        : `<p style="font-size:13px; color:#94a3b8; text-align:center; margin-bottom:16px;">
            A meeting link will be shared once the provider confirms.
           </p>`
      }
    </div>

    <!-- Footer -->
    <div class="footer">
      <p>
        Need to reschedule or have questions?<br/>
        Manage your appointments at <a href="${process.env.APP_URL || 'http://localhost:3000'}/appointments">Appointy</a>
      </p>
      <p style="margin-top: 12px;">
        &copy; ${new Date().getFullYear()} Appointy. All rights reserved.
      </p>
    </div>

  </div>
</body>
</html>
        `;

    await sendEmail(
      booking.userEmail,
      `Booking Confirmed: ${new Date(booking.selectedDate).toDateString()}`,
      emailHtml
    );
  } catch (error) {
    console.error(`[NOTIFICATION ERROR]`, error.message);
  }
};

eventBus.on("bookingCreated", async (booking) => {
  await processNotifications(booking);
});

export default {};
