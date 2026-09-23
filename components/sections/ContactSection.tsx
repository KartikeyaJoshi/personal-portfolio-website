"use client";

import * as React from "react";
import {
  Mail,
  Lock,
  ArrowUpRight,
  Handshake,
  CheckCircle,
  Linkedin,
  Github,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionLabel, PageTitle, DescriptionText } from "@/components/ui/Typography";
import { ContactCard } from "@/components/contact/ContactCard";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { PhoneInput } from "@/components/ui/PhoneInput";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { FooterCTA } from "@/components/layout/FooterCTA";
import { SocialButton } from "@/components/shared/SocialButton";
import { countryCodes } from "@/data/country-codes";
import { motion, AnimatePresence } from "framer-motion";

const emptyForm = {
  name: "",
  email: "",
  countryIso: "IN",
  phone: "",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = React.useState(emptyForm);
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.message) return;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      setStatus("error");
      return;
    }

    const country = countryCodes.find((c) => c.code === form.countryIso);
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (!country?.dial || !phoneDigits) {
      setStatus("error");
      return;
    }

    const fullPhone = `${country.dial} ${phoneDigits}`;
    setStatus("submitting");

    try {
      // Web3Forms free tier requires browser-side submit (server needs paid + IP whitelist)
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name.trim(),
          email: form.email.trim(),
          phone: fullPhone,
          subject: `Portfolio inquiry from ${form.name.trim()}`,
          from_name: "Portfolio Contact",
          botcheck: false,
          message: `Mobile: ${fullPhone} (${country.label})\n\n${form.message.trim()}`,
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !data.success) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setForm(emptyForm);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="flex min-h-full w-full flex-col justify-center select-none py-6 md:py-8">
      <Container className="max-w-[1412px] space-y-6">
        {/* Contact Split Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-[443px_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
          
          {/* LEFT: Page intro and contact cards */}
          <div className="flex flex-col min-w-0">
            <div>
              <SectionLabel>{"Let's Connect"}</SectionLabel>
              <PageTitle>Get In Touch</PageTitle>
              <DescriptionText>
                {
                  "Whether it's full-stack SaaS, cloud platforms, product engineering, or collaborations — I'd love to connect."
                }
              </DescriptionText>
            </div>

            <div className="flex flex-col gap-2 mt-7">
              <ContactCard
                icon={Mail}
                title="Email"
                detail="devkartikeyajoshi@gmail.com"
                subDetail=""
                href="mailto:devkartikeyajoshi@gmail.com"
              />
              <ContactCard
                icon={WhatsAppIcon}
                title="Chat on WhatsApp"
                detail="+91 83818-38880"
                subDetail=""
                href={`https://wa.me/${918381838880}`}
              />
              <ContactCard
                icon={Linkedin}
                title="Linkedin"
                detail="kartikeyajoshii"
                subDetail=""
                href="https://www.linkedin.com/in/kartikeyajoshii"
              />
            </div>
          </div>

          {/* RIGHT: Large Message Form Card */}
          <div className="w-full max-w-[839px] lg:pt-5 min-w-0">
            <Card className="p-5 sm:p-8 md:p-8 lg:p-8 space-y-7 relative overflow-hidden">
              <div>
                <h3 className="font-body text-[24px] font-semibold text-text-primary leading-tight">
                  Send Me a Message
                </h3>
                <p className="font-body text-base text-text-primary mt-3">
                  {"Have an idea, collaboration, or opportunity? Send me a message and I'll get back to you as soon as possible."}
                </p>
              </div>

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="flex flex-col items-center text-center py-10 gap-4"
                  >
                    <CheckCircle className="w-14 h-14 text-accent-green-text" strokeWidth={1.8} />
                    <div className="space-y-1">
                      <h4 className="font-heading text-lg font-bold text-text-primary">
                        Message Sent!
                      </h4>
                      <p className="font-body text-sm text-text-secondary max-w-sm leading-relaxed">
                        {
                          "Thank you for reaching out. Your message has been received, and I'll get back to you shortly."
                        }
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    {/* Row 1: Name and Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        label="Your Name"
                        id="name"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={handleInputChange}
                        required
                        disabled={status === "submitting"}
                      />
                      <Input
                        label="Your Email"
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={handleInputChange}
                        required
                        disabled={status === "submitting"}
                      />
                    </div>

                    {/* Row 2: Mobile */}
                    <PhoneInput
                      label="Mobile No"
                      countryIso={form.countryIso}
                      phone={form.phone}
                      onCountryIsoChange={(countryIso) =>
                        setForm((prev) => ({ ...prev, countryIso }))
                      }
                      onPhoneChange={(phone) => setForm((prev) => ({ ...prev, phone }))}
                      required
                      disabled={status === "submitting"}
                    />

                    {/* Row 3: Message Textarea */}
                    <Textarea
                      label="Your Message"
                      id="message"
                      placeholder="Tell me a little about your project, opportunity or idea..."
                      value={form.message}
                      onChange={handleInputChange}
                      required
                      disabled={status === "submitting"}
                    />

                    {/* Bottom Actions Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <div className="flex w-full flex-col gap-2 sm:w-auto">
                        <Button
                          type="submit"
                          variant="primary"
                          rightIcon={ArrowUpRight}
                          disabled={status === "submitting"}
                          className="w-full sm:w-auto min-w-[180px]"
                        >
                          {status === "submitting" ? "Sending..." : "Send Message"}
                        </Button>
                        {status === "error" && (
                          <p className="font-body text-xs text-red-600 dark:text-red-400">
                            Something went wrong. Please try again or email me directly.
                          </p>
                        )}
                      </div>

                      {/* Security details banner */}
                      <div className="flex items-start sm:items-center gap-2 text-text-muted select-none min-w-0">
                        <Lock className="w-4 h-4 flex-shrink-0" strokeWidth={1.8} />
                        <span className="font-body text-xs leading-normal break-words">
                          Your information will only be used to respond to your message.
                        </span>
                      </div>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </Card>
          </div>

        </div>

        {/* Bottom Socials CTA */}
        <div id="socials">
          <FooterCTA
            icon={Handshake}
            title="Let's collaborate on products that ship."
            description="I'm always excited to connect with founders, engineers, and teams building SaaS."
            rightElement={
              <div className="flex flex-col gap-2.5 w-full md:w-auto select-none mt-2 md:mt-0 min-w-0">
                <span className="font-body text-[10px] font-bold text-text-muted uppercase tracking-widest text-left md:text-right">
                  Find me on
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <SocialButton icon={Linkedin} href="https://www.linkedin.com/in/kartikeyajoshii" aria-label="LinkedIn" />
                  <SocialButton icon={Github} href="https://www.github.com/kartikeyajoshi" aria-label="GitHub" />
                  <SocialButton icon={Mail} href="mailto:devkartikeyajoshi@gmail.com" aria-label="Email" />
                </div>
              </div>
            }
          />
        </div>

      </Container>
    </section>
  );
}
