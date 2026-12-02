import React, { useState, useEffect } from 'react';

export default function ContactModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
      onClose();
    }, 2200);
  };

  return (
    <div
      className="modal-backdrop fixed inset-0 bg-black/65 backdrop-blur-md flex items-center justify-center z-[100] p-4 sm:p-6 animate-modalBackdropFade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Contact Riyaj"
    >
      <div
        className="modal-dialog bg-white rounded-[20px] border border-[#ff4b1e]/30 max-w-[500px] w-full max-h-[90vh] overflow-y-auto p-6 sm:p-[2.5rem_2.2rem] relative shadow-[0_25px_60px_rgba(0,0,0,0.25)] animate-modalScaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn absolute top-4 right-4 sm:top-[1.2rem] sm:right-[1.4rem] w-9 h-9 rounded-full inline-flex items-center justify-center text-[1.75rem] leading-none text-[#80808a] transition-all duration-250 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:text-[#ff4b1e] hover:bg-[#ff4b1e]/10 hover:rotate-90 cursor-pointer"
          onClick={onClose}
          aria-label="Close dialog"
        >
          &times;
        </button>

        <h3 className="modal-heading text-[1.45rem] sm:text-[1.65rem] font-extrabold tracking-[-0.02em] pr-8 mb-[0.4rem] text-[#121214]">
          Let's Build Something <span className="text-orange text-[#ff4b1e]">Striking.</span>
        </h3>
        <p className="modal-sub text-[0.88rem] sm:text-[0.92rem] text-[#4a4a52] leading-[1.5] mb-6 sm:mb-[1.8rem]">
          Have an exciting project, creative collaboration, or full-time opportunity? Get in touch!
        </p>

        {submitted ? (
          <div className="modal-success-msg p-6 bg-emerald-50 text-emerald-800 rounded-xl text-center font-semibold">
            🎉 Message sent! Riyaj will get back to you shortly.
          </div>
        ) : (
          <form className="modal-form flex flex-col gap-4 sm:gap-[1.2rem]" onSubmit={handleSubmit}>
            <div className="form-field flex flex-col gap-1">
              <label htmlFor="contact-name" className="text-[0.75rem] font-bold uppercase tracking-[0.05em] text-[#4a4a52]">Your Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Alex Morgan"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="py-3 sm:py-[0.85rem] px-4 border border-[#d4d4d8] rounded-xl font-inherit text-[0.95rem] bg-[#fafafa] transition-all duration-200 focus:outline-none focus:border-[#ff4b1e] focus:bg-white focus:ring-[3px] focus:ring-[#ff4b1e]/12"
              />
            </div>

            <div className="form-field flex flex-col gap-1">
              <label htmlFor="contact-email" className="text-[0.75rem] font-bold uppercase tracking-[0.05em] text-[#4a4a52]">Email Address</label>
              <input
                id="contact-email"
                type="email"
                placeholder="alex@company.com"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="py-3 sm:py-[0.85rem] px-4 border border-[#d4d4d8] rounded-xl font-inherit text-[0.95rem] bg-[#fafafa] transition-all duration-200 focus:outline-none focus:border-[#ff4b1e] focus:bg-white focus:ring-[3px] focus:ring-[#ff4b1e]/12"
              />
            </div>

            <div className="form-field flex flex-col gap-1">
              <label htmlFor="contact-message" className="text-[0.75rem] font-bold uppercase tracking-[0.05em] text-[#4a4a52]">Project Description</label>
              <textarea
                id="contact-message"
                rows="4"
                placeholder="Tell me about your product, timeline, and vision..."
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="py-3 sm:py-[0.85rem] px-4 border border-[#d4d4d8] rounded-xl font-inherit text-[0.95rem] bg-[#fafafa] transition-all duration-200 focus:outline-none focus:border-[#ff4b1e] focus:bg-white focus:ring-[3px] focus:ring-[#ff4b1e]/12 resize-y"
              ></textarea>
            </div>

            <button
              type="submit"
              className="modal-submit-btn bg-[#ff4b1e] text-white text-[0.95rem] font-bold p-[0.95rem] rounded-full mt-1 shadow-[0_8px_25px_rgba(255,75,30,0.4)] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:bg-[#e63e14] hover:-translate-y-[2px] hover:scale-[1.02] hover:shadow-[0_12px_30px_rgba(255,75,30,0.45)] active:scale-[0.98] cursor-pointer"
            >
              Send Message 🚀
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
