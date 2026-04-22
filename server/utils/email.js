import { Resend } from "resend";

let resend;

export const sendEmail = async (to, subject, html) => {
    try {
        if (!resend) {
            if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 're_your_api_key') {
                console.error("[RESEND ERROR] Valid API key is missing. Skipping email.");
                return { success: false, error: "Missing API Key" };
            }
            resend = new Resend(process.env.RESEND_API_KEY);
        }

        const { data, error } = await resend.emails.send({
            from: process.env.EMAIL_FROM || "Appointy <onboarding@resend.dev>",
            to,
            subject,
            html,
        });

        if (error) {
            console.error("[RESEND ERROR]", error);
            return { success: false, error };
        }

        return { success: true, data };
    } catch (err) {
        console.error("[RESEND EXCEPTION]", err.message);
        return { success: false, error: err.message };
    }
};
