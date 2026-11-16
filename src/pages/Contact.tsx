import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import emailjs from "emailjs-com";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const BLOCKED_DOMAINS = new Set([
  "mailinator.com",
  "guerrillamail.com",
  "10minutemail.com",
  "yopmail.com",
  "trashmail.com",
  "fakeinbox.com",
  "getnada.com",
  "dispostable.com",
  "mintemail.com",
  "spamgourmet.com",
  "sharklasers.com",
  "maildrop.cc",
  "moakt.com",
  "mytemp.email",
  "throwawaymail.com",
  "mailnesia.com",
  "mailcatch.com",
  "mail-temp.com",
  "emailondeck.com",
]);

// Blocks disposable/test addresses, including every temp-mail.* / tempmail.* domain.
const isValidEmail = (email: string) => {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false;
  const domain = email.split("@")[1]?.toLowerCase();
  if (!domain) return false;
  return !(BLOCKED_DOMAINS.has(domain) || /^temp-?mail\./.test(domain));
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "elanche97@gmail.com",
    href: "mailto:elanche97@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: "+91 9942644999",
    href: "tel:+919942644999",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Coimbatore, Tamil Nadu, India",
    href: "https://maps.google.com/?q=Coimbatore,Tamil+Nadu,India",
  },
];

const socials = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/elanchezhiyan",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/Elanchezhiyan-P",
  },
];

const fieldClass =
  "w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 transition-colors text-sm";

const card =
  "rounded-2xl bg-white dark:bg-gray-900 border border-blue-100 dark:border-blue-900 shadow";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const isFormValid =
    formData.name.trim() !== "" &&
    formData.subject.trim() !== "" &&
    formData.message.trim() !== "" &&
    isValidEmail(formData.email);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(formData.email)) {
      toast({
        title: "Invalid email address!",
        description:
          "Please enter a valid email address and avoid disposable/test email services.",
        variant: "destructive",
      });
      return;
    }
    setIsSubmitting(true);
    emailjs
      .send(
        "elan_serviceId",
        "template_contactus",
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        "FYZYdf1_r-enWrKCY"
      )
      .then(
        () => {
          toast({
            title: "Message sent successfully!",
            description: "Thank you for reaching out. I'll get back to you soon.",
          });
          setFormData({ name: "", email: "", subject: "", message: "" });
          setIsSubmitting(false);
        },
        () => {
          toast({
            title: "Failed to send message.",
            description: "Please try again later or contact me directly.",
            variant: "destructive",
          });
          setIsSubmitting(false);
        }
      );
  };

  // Disable right-click on this page (kept from the previous version)
  useEffect(() => {
    const block = (e: MouseEvent) => e.preventDefault();
    document.addEventListener("contextmenu", block);
    return () => document.removeEventListener("contextmenu", block);
  }, []);

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 relative z-10"
      role="main"
      aria-label="Contact Elanchezhiyan - Get in Touch"
    >
      <div className="container mx-auto px-4 py-12 space-y-14">
        {/* Hero */}
        <section className="text-center max-w-2xl mx-auto">
          <Badge className="mb-4 bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 tracking-widest">
            CONTACT
          </Badge>
          <h1 className="text-3xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Let's talk about your project
          </h1>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-300">
            Tell me what you need built, fixed or deployed. I reply within 24
            hours.
          </p>
        </section>

        {/* Form + details */}
        <section className="grid grid-cols-1 md:grid-cols-5 gap-6 max-w-5xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className={`${card} p-6 space-y-4 md:col-span-3`}
            aria-labelledby="contact-form-heading"
          >
            <h2 id="contact-form-heading" className="text-xl font-bold">
              Send me a message
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs font-medium mb-1">
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className={fieldClass}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-medium mb-1">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={fieldClass}
                  placeholder="john@example.com"
                  aria-invalid={
                    formData.email !== "" && !isValidEmail(formData.email)
                  }
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-xs font-medium mb-1">
                Subject *
              </label>
              <input
                id="subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className={fieldClass}
                placeholder="Project discussion"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-xs font-medium mb-1">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                value={formData.message}
                onChange={handleChange}
                className={`${fieldClass} resize-none`}
                placeholder="Tell me about your project..."
              />
            </div>
            <Button
              type="submit"
              disabled={isSubmitting || !isFormValid}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white"
            >
              <Send className="h-4 w-4 mr-2" />
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </form>

          <div className="md:col-span-2 space-y-4">
            <div className={`${card} p-5 space-y-1`}>
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                >
                  <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                    <info.icon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {info.label}
                    </div>
                    <div className="text-sm font-medium break-words">
                      {info.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className={`${card} p-5 space-y-3`}>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>Mon–Fri, 9:00 AM – 6:00 PM IST (GMT+5:30)</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Globe className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>Remote — working with teams worldwide</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                Available for new projects
              </div>
            </div>

            <div className={`${card} p-5 flex gap-3`}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border border-blue-100 dark:border-blue-900 text-sm hover:border-blue-400 transition-colors"
                >
                  <s.icon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Next steps */}
        <section className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/services"
            className={`${card} p-6 group hover:shadow-lg hover:-translate-y-1 transition-all`}
          >
            <h3 className="font-semibold text-lg mb-1">Explore my services</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
              Development, cloud hosting, Microsoft 365 setup and fixed-price
              packages.
            </p>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400">
              View services
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
          <Link
            to="/services"
            className={`${card} p-6 group hover:shadow-lg hover:-translate-y-1 transition-all`}
          >
            <h3 className="font-semibold text-lg mb-1">Book a session</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
              Prefer a call? Book mentoring, a resume review or a consultation on the Services page.
            </p>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400">
              Book now
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </section>
      </div>
    </div>
  );
};

export default Contact;
