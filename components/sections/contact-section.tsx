"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";
import { Button, ButtonProps } from "@/components/ui/button";

const APP_EMAIL = "info@acpcladding.com";
const APP_PHONE = "+1 (555) 123-4567";
const APP_PHONE_2 = "+1 (555) 987-6543";

export default function ContactSection() {
  const socialLinks = [
    {
      icon: Facebook,
      href: "https://facebook.com",
      label: "Facebook",
    },
    {
      icon: Twitter,
      href: "https://twitter.com",
      label: "Twitter",
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com",
      label: "LinkedIn",
    },
    {
      icon: Instagram,
      href: "https://instagram.com",
      label: "Instagram",
    },
  ];

  return (
    <section
      id="contact"
      className="min-h-screen w-full relative overflow-hidden bg-slate-50"
    >
      <div className="mx-auto h-full max-w-6xl lg:border-x border-slate-200">
        <div className="flex grow flex-col justify-center px-4 md:px-6 pt-32 pb-16">
          <h2 className="text-4xl font-bold md:text-5xl text-slate-900">
            Get In Touch
          </h2>
          <p className="text-slate-600 mb-5 text-base">
            Contact our team for your ACP cladding project inquiries.
          </p>
        </div>

        <div className="grid md:grid-cols-3">
          <Box
            icon={Mail}
            title="Email"
            description="We respond to all emails within 24 hours."
          >
            <a
              href={`mailto:${APP_EMAIL}`}
              className="font-mono text-base font-medium tracking-wide hover:underline text-slate-900"
            >
              {APP_EMAIL}
            </a>
            <CopyButton className="size-6" text={APP_EMAIL} />
          </Box>

          <Box
            icon={MapPin}
            title="Office"
            description="Drop by our office for a consultation."
          >
            <span className="font-mono text-base font-medium tracking-wide text-slate-900">
              123 Building Street, City, State 12345
            </span>
          </Box>

          <Box
            icon={Phone}
            title="Phone"
            description="We're available Mon-Fri, 9am-5pm."
            className="border-b-0 md:border-r-0"
          >
            <div>
              <div className="flex items-center gap-x-2">
                <a
                  href={`tel:${APP_PHONE}`}
                  className="block font-mono text-base font-medium tracking-wide hover:underline text-slate-900"
                >
                  {APP_PHONE}
                </a>
                <CopyButton className="size-6" text={APP_PHONE} />
              </div>
              <div className="flex items-center gap-x-2 mt-2">
                <a
                  href={`tel:${APP_PHONE_2}`}
                  className="block font-mono text-base font-medium tracking-wide hover:underline text-slate-900"
                >
                  {APP_PHONE_2}
                </a>
                <CopyButton className="size-6" text={APP_PHONE_2} />
              </div>
            </div>
          </Box>
        </div>

        <div className="relative flex h-full min-h-[320px] items-center justify-center py-16 mt-16">
          <div
            className={cn(
              "absolute inset-0 size-full",
              "bg-[radial-gradient(rgba(0,0,0,0.15)_2px,transparent_2px)]",
              "bg-[size:32px_32px]",
              "[mask-image:radial-gradient(ellipse_at_center,white_50%,transparent)]"
            )}
          />

          <div className="relative z-10 space-y-6">
            <h3 className="text-center text-3xl font-bold md:text-4xl text-slate-900">
              Find us online
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-x-2 rounded-full border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2 transition-colors shadow-sm"
                >
                  <link.icon className="size-4 text-slate-700" />
                  <span className="font-mono text-sm font-medium tracking-wide text-slate-900">
                    {link.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BorderSeparator() {
  return (
    <div className="absolute inset-x-0 h-px w-full border-b border-slate-200" />
  );
}

type ContactBox = React.ComponentProps<"div"> & {
  icon: React.ElementType;
  title: string;
  description: string;
};

function Box({
  title,
  description,
  className,
  children,
  icon: Icon,
}: ContactBox) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between border-b md:border-r md:border-b-0 border-slate-200",
        className
      )}
    >
      <div className="flex items-center gap-x-3 border-b border-slate-200 bg-slate-50 p-4">
        <Icon className="size-5 text-slate-600" strokeWidth={1} />
        <h3 className="text-lg font-medium tracking-wider text-slate-900">
          {title}
        </h3>
      </div>
      <div className="flex items-center gap-x-2 p-4 py-12">{children}</div>
      <div className="border-t border-slate-200 p-4">
        <p className="text-sm text-slate-600">{description}</p>
      </div>
    </div>
  );
}

type CopyButtonProps = ButtonProps & {
  text: string;
};

function CopyButton({
  className,
  variant = "ghost",
  size = "icon",
  text,
  ...props
}: CopyButtonProps) {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      className={cn("disabled:opacity-100", className)}
      onClick={handleCopy}
      aria-label={copied ? "Copied" : "Copy to clipboard"}
      disabled={copied || props.disabled}
      {...props}
    >
      <div
        className={cn(
          "transition-all",
          copied ? "scale-100 opacity-100" : "scale-0 opacity-0"
        )}
      >
        <Check className="size-3.5 stroke-emerald-500" aria-hidden="true" />
      </div>
      <div
        className={cn(
          "absolute transition-all",
          copied ? "scale-0 opacity-0" : "scale-100 opacity-100"
        )}
      >
        <Copy aria-hidden="true" className="size-3.5" />
      </div>
    </Button>
  );
}
