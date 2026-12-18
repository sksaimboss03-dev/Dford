import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Send, X } from 'lucide-react';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const [topic, setTopic] = useState('Shipping & Tracking');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTicketId(null);
        setError(null);
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  const handleClose = () => {
    setTicketId(null);
    setError(null);
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, orderNumber, topic, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Could not send message.');
      setTicketId(data.ticketId);
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label="Contact DFORD Support">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={handleClose} />

      <div className="relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-zinc-200 bg-white shadow-2xl sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 text-[#0B3D2E]" />
            <h2 className="font-display text-xl font-semibold text-[#14231C] sm:text-2xl">Contact DFORD Support</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close contact dialog"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 hover:border-zinc-400"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {ticketId ? (
          <div className="p-5 text-center sm:p-6">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#145A32]" />
            <h3 className="mt-3 font-display text-2xl font-medium text-[#14231C]">
              Inquiry Received ({ticketId})
            </h3>
            <p className="mt-2 text-sm text-[#5C6B63]">
              Thank you, {name}. Our support specialist team replies within 24–48 business hours.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 rounded-md bg-[#0B3D2E] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#145A32]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 p-4 sm:space-y-4 sm:p-6">
            <p className="text-xs text-[#5C6B63]">
              DFORD is a dropshipping store supplied by AliExpress. Include your order number for
              shipping, tracking, or damaged-item inquiries.
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-[#14231C]">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm text-[#14231C] focus:border-[#0B3D2E] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-[#14231C]">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm text-[#14231C] focus:border-[#0B3D2E] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-order" className="block text-xs font-semibold text-[#14231C]">
                  Order Number (Optional)
                </label>
                <input
                  id="contact-order"
                  type="text"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  placeholder="DF-1042"
                  className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm text-[#14231C] focus:border-[#0B3D2E] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#14231C]">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-[#14231C] focus:border-[#0B3D2E] focus:outline-none"
                >
                  <option>Shipping &amp; Tracking</option>
                  <option>Damaged / Wrong Item Claim</option>
                  <option>Order Change / Cancellation</option>
                  <option>General Question</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-[#14231C]">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us how we can help..."
                className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm text-[#14231C] focus:border-[#0B3D2E] focus:outline-none"
              />
            </div>

            {error && (
              <p className="rounded bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0B3D2E] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#145A32] disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
