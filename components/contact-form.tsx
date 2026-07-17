"use client";

import type React from "react";
import { useState, useEffect, useRef } from "react";
import { Rocket, AlertCircle, Mail, Phone, User, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

type FieldErrors = { name?: string; email?: string; message?: string };

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const recipientEmail = "ravindusdc@gmail.com";

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    if (formRef.current) observer.observe(formRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FieldErrors]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (serverError) setServerError(null);
    if (success) setSuccess(false);
  };

  const validateForm = (): boolean => {
    const newErrors: FieldErrors = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your name";
    if (!formData.email.trim()) newErrors.email = "Please enter your email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Please enter a valid email";
    if (!formData.message.trim()) newErrors.message = "Please enter a message";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    setServerError(null);
    try {
      const subject = encodeURIComponent(`New enquiry from ${formData.name}`);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || "Not provided"}\n\nMessage:\n${formData.message}`);
      window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
      setFormData({ name: "", email: "", phone: "", message: "" });
      setSuccess(true);
    } catch {
      setServerError("Could not open your mail app. Please email directly.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      ref={formRef}
      className={cn(
        "mx-auto max-w-lg transition-all duration-1000 ease-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      )}
    >
      <div className="glass-card p-8">
        {success && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm flex items-center gap-2">
            <Rocket className="h-4 w-4 flex-shrink-0" />
            Your mail app opened with the message. Sent! 🚀
          </div>
        )}
        {serverError && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />{serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Name */}
          <div className="space-y-1.5">
            <label htmlFor="name" className="text-sm text-gray-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-gray-400" /> Your Name
              </span>
              {errors.name && <span className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="h-3 w-3" />{errors.name}</span>}
            </label>
            <input id="name" name="name" value={formData.name} onChange={handleChange}
              placeholder="Ravindu"
              className={cn("w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-gray-500/40 transition-all",
                errors.name ? "border-red-500/50" : "border-white/10 focus:border-gray-500/50")} />
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-sm text-gray-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-gray-400" /> Email Address
              </span>
              {errors.email && <span className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="h-3 w-3" />{errors.email}</span>}
            </label>
            <input id="email" name="email" type="email" value={formData.email} onChange={handleChange}
              placeholder="you@example.com"
              className={cn("w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-gray-500/40 transition-all",
                errors.email ? "border-red-500/50" : "border-white/10 focus:border-gray-500/50")} />
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <label htmlFor="phone" className="text-sm text-gray-300 flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-gray-400" />
              Phone <span className="text-gray-600 text-xs">(optional)</span>
            </label>
            <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange}
              placeholder="+94 77 000 0000"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-gray-500/40 focus:border-gray-500/50 transition-all" />
          </div>

          {/* Message */}
          <div className="space-y-1.5">
            <label htmlFor="message" className="text-sm text-gray-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <MessageSquare className="h-3.5 w-3.5 text-gray-400" /> Message
              </span>
              {errors.message && <span className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="h-3 w-3" />{errors.message}</span>}
            </label>
            <textarea id="message" name="message" value={formData.message} onChange={handleChange}
              placeholder="Tell me about your project or opportunity..." rows={5}
              className={cn("w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-gray-500/40 transition-all resize-none",
                errors.message ? "border-red-500/50" : "border-white/10 focus:border-gray-500/50")} />
          </div>

          <button type="submit" disabled={isSubmitting}
            className="w-full py-3 rounded-xl btn-gradient font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
            <Rocket className="h-4 w-4" />
            {isSubmitting ? "Opening mail app..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}
