'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Mail,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

export function ContactClient() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatusMessage(null);

    // Client-side quick check
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Please fill out all required fields before submitting.',
      });
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatusMessage({
          type: 'success',
          text: data.message || 'Your inquiry was sent successfully!',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatusMessage({
          type: 'error',
          text: data.error || 'Something went wrong. Please try again.',
        });
      }
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: 'Network error. Please check your connection and try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        badge="Get in Touch"
        title="Contact SharingWala Support"
        description="Have questions about KYC verification, safety protocols, or reporting a ride issue? Our dedicated support team is here to assist."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <Badge variant="emerald">Direct Channels</Badge>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              We&apos;re Here to Help You Commute Confidently
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Whether you need assistance with driver onboarding, account
              settings, or general platform inquiries, reach out to our team.
            </p>

            <div className="space-y-4 pt-2">
              <Card className="flex items-start gap-4 p-5">
                <div className="w-10 h-10 rounded-xl bg-brand-gold-500/15 text-brand-gold-500 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Email Support</h4>
                  <a
                    href={`mailto:${SITE_CONFIG.supportEmail}`}
                    className="text-xs text-brand-gold-400 hover:underline font-semibold"
                  >
                    {SITE_CONFIG.supportEmail}
                  </a>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Average response time: &lt; 24 hours
                  </div>
                </div>
              </Card>

              <Card className="flex items-start gap-4 p-5">
                <div className="w-10 h-10 rounded-xl bg-brand-carpool/15 text-brand-carpool-emerald flex-shrink-0 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">
                    Emergency & Safety Helpline
                  </h4>
                  <div className="text-xs font-semibold text-slate-300">
                    {SITE_CONFIG.safetyHelpline}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Available 24/7 for active in-ride emergencies
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-brand-dark-card border border-brand-dark-border p-8 rounded-2xl shadow-2xl space-y-6">
              <h3 className="text-xl font-bold text-white">
                Send Us an Official Message
              </h3>

              {statusMessage && (
                <div
                  className={`p-4 rounded-xl flex items-start gap-3 text-sm ${
                    statusMessage.type === 'success'
                      ? 'bg-emerald-950/40 border border-emerald-500/40 text-emerald-300'
                      : 'bg-red-950/40 border border-red-500/40 text-red-300'
                  }`}
                >
                  {statusMessage.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-400" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-brand-dark-surface border border-brand-dark-border text-white text-sm focus:outline-none focus:border-brand-gold-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rahul@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-brand-dark-surface border border-brand-dark-border text-white text-sm focus:outline-none focus:border-brand-gold-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">
                    Subject Line *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. KYC Verification Query / Route Support"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-brand-dark-surface border border-brand-dark-border text-white text-sm focus:outline-none focus:border-brand-gold-500 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">
                    Your Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Describe your inquiry in detail..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-brand-dark-surface border border-brand-dark-border text-white text-sm focus:outline-none focus:border-brand-gold-500 transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    isLoading={isLoading}
                    className="w-full sm:w-auto"
                    rightIcon={<Send className="w-4 h-4" />}
                  >
                    Submit Support Ticket
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

