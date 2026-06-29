import React from "react";
import Link from "next/link";
import { getProducts } from "../lib/actions";
import ProductList from "../components/ProductList";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  HelpCircle,
  Headphones,
  CheckCircle,
  Coins,
  Mail,
  Send,
  Lock,
} from "lucide-react";

export const revalidate = 0; // Disable static cache to reflect database changes dynamically

export default async function Home() {
  const products = await getProducts();

  // Features list for "Why Choose Us"
  const features = [
    {
      icon: <Zap className="h-6 w-6 text-indigo-400" />,
      title: "Instant Delivery",
      desc: "Receive your premium account login credentials and activation guidelines within minutes of payment confirmation.",
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-indigo-400" />,
      title: "Trusted Seller",
      desc: "Hundreds of active users trust us for their premium subscriptions. Check out our positive community feedback.",
    },
    {
      icon: <Lock className="h-6 w-6 text-indigo-400" />,
      title: "Secure Payment",
      desc: "We accept manual payments through trusted local Bangladeshi MFS networks (bKash, Nagad, and Rocket).",
    },
    {
      icon: <Coins className="h-6 w-6 text-indigo-400" />,
      title: "Affordable Pricing",
      desc: "Get access to top-tier AI and software subscriptions at a fraction of their direct dollar cost.",
    },
    {
      icon: <Headphones className="h-6 w-6 text-indigo-400" />,
      title: "Active Support",
      desc: "Facing issues? Our support representatives are available on Messenger and WhatsApp to assist you immediately.",
    },
    {
      icon: <CheckCircle className="h-6 w-6 text-indigo-400" />,
      title: "100% Genuine Accounts",
      desc: "All subscriptions are purchased through official channels. No cracked, carded, or unstable accounts.",
    },
  ];

  // How it works steps
  const steps = [
    {
      num: "01",
      title: "Choose Product",
      desc: "Browse our premium listings, select your subscription, and add it to your shopping cart.",
    },
    {
      num: "02",
      title: "Complete Payment",
      desc: "Copy our merchant number, send the amount manually, and submit your Transaction ID (TrxID) in the checkout form.",
    },
    {
      num: "03",
      title: "Receive Access",
      desc: "Once payment is verified, we will email you the account login details or send them to your Facebook profile.",
    },
  ];

  // FAQ Accordion data
  const faqs = [
    {
      q: "How long does delivery take?",
      a: "Typically, delivery is completed within 10 to 30 minutes of order placement. In rare circumstances or during off-peak hours, it might take up to 2 hours. We will notify you via Email or Facebook as soon as it's sent.",
    },
    {
      q: "Which payment methods do you accept?",
      a: "We support manual payments through bKash Personal/Send Money, Nagad Personal, and Rocket. The exact account numbers and payment details will be shown during the checkout process.",
    },
    {
      q: "Are the subscriptions genuine and shared or private?",
      a: "Yes! All accounts are 100% genuine. Depending on the product and pricing option, we offer both Shared profile access (where you get a dedicated profile in a group account) and Private accounts (registered on your personal email). Product descriptions specify the details.",
    },
    {
      q: "What happens if a subscription stops working before the expiry date?",
      a: "We offer a full-term warranty for all our subscriptions. If you encounter any login or activation issues, simply reach out to us via our Facebook Page or WhatsApp with your Order ID, and we will replace or repair the account immediately.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-zinc-950 flex items-center">
        {/* Glow Effects */}
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-violet-600/10 blur-[120px] rounded-full pointer-events-none animate-float" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/5 blur-[150px] rounded-full pointer-events-none animate-float" style={{ animationDelay: "2s" }} />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-xs font-semibold text-zinc-300 backdrop-blur-md mb-6 hover:border-white/20 transition-all duration-300">
            👑 Digital Subscription Store in Bangladesh
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.1] md:leading-[1.15]">
            Premium AI Tools & Subscriptions at{" "}
            <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Affordable Prices
            </span>
          </h1>
          <p className="mt-6 text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto font-medium">
            Get instant, genuine access to Claude Pro, ChatGPT Plus, Gemini Pro, Canva Pro, Cursor Pro, Perplexity Pro, and other premium digital services.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#products"
              className="flex w-full sm:w-auto h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-8 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 hover:from-violet-700 hover:to-indigo-700 hover:scale-[1.02] transition-all duration-300"
            >
              Browse Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#how-it-works"
              className="flex w-full sm:w-auto h-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-8 text-sm font-bold text-zinc-300 hover:text-white hover:bg-white/10 transition-all duration-300"
            >
              How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE US */}
      <section id="why-choose-us" className="py-24 border-t border-white/5 bg-zinc-950/50 relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase bg-indigo-500/10 px-3.5 py-1.5 rounded-full border border-indigo-500/20">
              Why Choose Us
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Unmatched Subscription Experience
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-400">
              We ensure our clients receive a safe, speedy, and original subscription setup. Here's why thousands of tech enthusiasts choose Premium Cloud BD.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feat, idx) => (
              <div key={idx} className="p-6 rounded-2xl glass glass-hover">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-500/20 mb-6">
                  {feat.icon}
                </div>
                <h3 className="text-lg font-bold text-zinc-100">{feat.title}</h3>
                <p className="mt-3 text-xs sm:text-sm text-zinc-400 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRODUCT LISTING */}
      <ProductList initialProducts={products} />

      {/* 4. HOW IT WORKS */}
      <section id="how-it-works" className="py-24 border-t border-white/5 bg-zinc-950/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase bg-indigo-500/10 px-3.5 py-1.5 rounded-full border border-indigo-500/20">
              Workflow
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              How To Purchase
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-400">
              Buying subscription access is simple. Follow these 3 easy steps to activate your tool.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 relative">
            {/* Step connecting lines */}
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-violet-600/30 to-indigo-600/30 -z-10" />

            {steps.map((step, idx) => (
              <div key={idx} className="relative p-6 rounded-2xl glass text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-extrabold text-lg shadow-lg shadow-indigo-600/20 mb-6">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-zinc-100">{step.title}</h3>
                <p className="mt-3 text-xs sm:text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ SECTION */}
      <section id="faq" className="py-24 border-t border-white/5 bg-zinc-950 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-violet-600/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase bg-indigo-500/10 px-3.5 py-1.5 rounded-full border border-indigo-500/20">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-400">
              Got questions about delivery, validation, or support? Find answers to our most popular queries here.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group rounded-2xl glass p-5 cursor-pointer transition-all duration-300 [&_summary::-webkit-details-marker]:hidden border border-white/5 open:border-indigo-500/20 open:bg-white/[0.03]"
              >
                <summary className="flex items-center justify-between text-base font-bold text-zinc-200 hover:text-white select-none">
                  <span className="flex items-center gap-3">
                    <HelpCircle className="h-5 w-5 text-indigo-400 shrink-0" />
                    {faq.q}
                  </span>
                  <span className="ml-1.5 flex-shrink-0 transition duration-300 group-open:-rotate-180">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-zinc-500 group-open:text-indigo-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 text-sm text-zinc-400 leading-relaxed pl-8 border-t border-white/5 pt-4">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONTACT SECTION */}
      <section id="contact" className="py-24 border-t border-white/5 bg-zinc-950/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase bg-indigo-500/10 px-3.5 py-1.5 rounded-full border border-indigo-500/20">
              Get In Touch
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Need Live Assistance?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-400">
              Reach out directly on our social support handles. We are online and ready to answer your questions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto">
            {/* Facebook Messenger */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center p-6 rounded-2xl glass glass-hover text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 mb-4 border border-blue-500/20">
                <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </div>
              <h4 className="text-sm font-bold text-zinc-100">Facebook Page</h4>
              <p className="text-xs text-zinc-500 mt-2">Premium Cloud BD</p>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/8801700000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center p-6 rounded-2xl glass glass-hover text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 mb-4 border border-emerald-500/20">
                <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 1.977 14.07 .953 11.997.954c-5.442 0-9.866 4.372-9.87 9.802 0 1.714.46 3.393 1.332 4.883l-.991 3.62 3.766-.975zm12.38-7.795c-.322-.162-1.902-.94-2.197-1.047-.297-.108-.512-.162-.726.162-.215.324-.83.162-1.018-.162l-.726-.726c-.215-.215-.215-.563 0-.778l.43-.43c.107-.107.162-.215.053-.43-.108-.215-.726-1.823-1.018-2.43-.284-.683-.572-.592-.726-.6h-.618c-.215 0-.563.08-.858.403-.295.324-1.127 1.101-1.127 2.685 0 1.584 1.155 3.118 1.316 3.334.162.215 2.274 3.472 5.508 4.872.77.332 1.37.53 1.838.68.773.245 1.478.21 2.035.127.62-.093 1.902-.777 2.17-1.49.27-.714.27-1.325.188-1.488-.08-.162-.322-.27-.643-.432z" />
                </svg>
              </div>
              <h4 className="text-sm font-bold text-zinc-100">WhatsApp Help</h4>
              <p className="text-xs text-zinc-500 mt-2">+880 1700-000000</p>
            </a>

            {/* Telegram */}
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center p-6 rounded-2xl glass glass-hover text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 mb-4 border border-cyan-500/20">
                <Send className="h-6 w-6" />
              </div>
              <h4 className="text-sm font-bold text-zinc-100">Telegram Channel</h4>
              <p className="text-xs text-zinc-500 mt-2">@PremiumCloudBD</p>
            </a>

            {/* Email */}
            <a
              href="mailto:support@premiumcloud.bd"
              className="flex flex-col items-center p-6 rounded-2xl glass glass-hover text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400 mb-4 border border-violet-500/20">
                <Mail className="h-6 w-6" />
              </div>
              <h4 className="text-sm font-bold text-zinc-100">Email Support</h4>
              <p className="text-xs text-zinc-500 mt-2">support@premiumcloud.bd</p>
            </a>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="border-t border-white/5 bg-zinc-950 py-12 text-zinc-500 text-xs sm:text-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-extrabold text-xs shadow shadow-indigo-500/25">
                P
              </span>
              PremiumCloud BD
            </span>
            <p className="text-center md:text-left text-zinc-600">
              © {new Date().getFullYear()} Premium Cloud BD. All rights reserved.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-zinc-400">
            <Link href="/" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <Link href="#contact" className="hover:text-white transition-colors">Contact Information</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
