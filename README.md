
## 🔗 Live Demo
Check out the live project here: [https://shortify-pro-url-shortener-qr-code.vercel.app]

Shortify Pro - Premium URL Shortener & QR Code Generator

Shortify Pro is a modern, fast, and secure URL shortener application. In addition to shortening long and complex URLs, it provides the convenience of instant QR code generation and custom link creation.

#Features
Custom URL Aliases: Users can create links using their preferred custom names.

Instant QR Code: A high-quality QR code is automatically generated for every short link.

Edge Function Redirection: The use of Supabase Edge Functions ensures super-fast redirection from anywhere in the world.

Modern UI/UX: A premium and responsive user interface built using Tailwind CSS and Shadcn UI.

One-Click Copy: Includes an instant clipboard copy option for user convenience.

#Tech Stack
Frontend: Next.js 15 (App Router), TypeScript, Tailwind CSS, Shadcn UI, Framer Motion.

Backend: Supabase (Database & Edge Functions).

Icons: Lucide React.

Deployment: Vercel.

🏗️ Project Structure
Plaintext
├── app/               # Next.js App Router (Dynamic Routing for Redirection)
├── components/        # Reusable UI Components (QRCode, Form, etc.)
├── supabase/          # Edge Functions (shorten_url, redirect)
├── public/            # Static Assets
└── lib/               # Utility functions and configurations

#Getting Started
Clone the Repository:

Bash
git clone https://github.com/asifmahmud99/Shortify_Pro-URL-Shortener-QR-Code-Generator.git
Install Dependencies:

Bash
pnpm install
Set Up Environment Variables:
Create a .env.local file and add your Supabase credentials:

Code snippet
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
Run the Development Server:

Bash
pnpm dev
📄 License
This project is licensed under the MIT License.

Developed with ❤️ by Asif GitHub Profile | Portfolio
The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
