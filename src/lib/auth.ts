import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { Resend } from "resend";
import { db } from "./db";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export const auth = betterAuth({
  database: prismaAdapter(db, { provider: "postgresql" }),
  trustedOrigins: [
    process.env.BETTER_AUTH_URL || "http://localhost:3000",
    "https://voter-education-platform.vercel.app",
  ],
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      if (resend) {
        try {
          await resend.emails.send({
            from: "Elimu <noreply@elimu.co.ke>",
            to: user.email,
            subject: "Verify your Elimu account",
            html: `
              <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:24px;background:#0a0a0f;color:#fafafa;border-radius:12px;border:1px solid rgba(255,255,255,0.08)">
                <h1 style="color:#C8A951">Elimu — Voter Education</h1>
                <p>Karibu! Welcome to Elimu, Kenya's voter education platform.</p>
                <p>Click the button below to verify your email and start learning:</p>
                <a href="${url}" style="display:inline-block;padding:12px 32px;background:#006400;color:#fff;border-radius:8px;text-decoration:none;font-weight:bold;margin:16px 0">Verify Email</a>
                <p style="color:rgba(255,255,255,0.4);font-size:12px">If you didn't create an account, you can ignore this email.</p>
              </div>
            `,
          });
        } catch {
          console.error(`Failed to send verification email to ${user.email}`);
        }
      }
      console.log(`Verification URL for ${user.email}: ${url}`);
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
});
