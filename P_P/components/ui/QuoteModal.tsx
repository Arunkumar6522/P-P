"use client";

import { useState, useEffect } from "react";
import { site } from "@/lib/site";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const productOptions = {
  "Turmeric": ["Turmeric Fingers", "Turmeric Bulbs", "Dried Turmeric", "Turmeric Powder", "Pharmaceutical Grade"],
  "Red Chilli": ["Guntur Sannam (S4)", "Ellachipuram Sannam (S4)", "Byadgi", "Hindupur (S7)", "Red Chilli Powder"],
  "Mango": ["Fresh Mangoes", "Mango Slices in Brine", "Sun-Dried Mango", "Dehydrated Mango"],
  "Other Products": ["Other Agricultural Products"],
};

const quantityOptions = ["Sample Order", "1-5 MT", "5-10 MT", "10-20 MT", "20+ MT", "Container Load (FCL)"];

type Status = { ok: boolean; text: string } | null;

export default function QuoteModal({ isOpen, onClose }: Props) {
  const [step, setStep] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [selectedVariety, setSelectedVariety] = useState("");
  const [selectedQuantity, setSelectedQuantity] = useState("");
  const [status, setStatus] = useState<Status>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSelectedProduct("");
      setSelectedVariety("");
      setSelectedQuantity("");
      setStatus(null);
    }
  }, [isOpen]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleProductSelect = (product: string) => {
    setSelectedProduct(product);
    setSelectedVariety("");
    setStep(2);
  };

  const handleVarietySelect = (variety: string) => {
    setSelectedVariety(variety);
    setStep(3);
  };

  const handleQuantitySelect = (quantity: string) => {
    setSelectedQuantity(quantity);
    setStep(4);
  };

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
      setSelectedProduct("");
    } else if (step === 3) {
      setStep(2);
      setSelectedVariety("");
    } else if (step === 4) {
      setStep(3);
      setSelectedQuantity("");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData) as Record<string, string>;
    
    if (!data.name || !/^\S+@\S+\.\S+$/.test(data.email ?? "")) {
      setStatus({ ok: false, text: "Please fill in your name and a valid email." });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    const payload = {
      product: selectedProduct,
      variety: selectedVariety,
      quantity: selectedQuantity,
      name: data.name,
      company: data.company || "",
      email: data.email,
      phone: data.phone || "",
      country: data.country || "",
      message: data.message || "",
    };

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbyUl5zahrJvE5f_bhg3WMD3ojp9zUjgBtbU7Jb362V1B22OpkZ7NEPw_8lQ8anDCTtd/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );
      
      // With no-cors mode, we can't read the response, but if no error thrown, assume success
      setStatus({ ok: true, text: "Thank you! Your quote request has been submitted. We'll get back to you soon." });
      
      // Reset form after 3 seconds
      setTimeout(() => {
        onClose();
      }, 3000);
      
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus({ ok: false, text: "Something went wrong. Please try again or contact us directly." });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const label = "text-[13px] font-medium text-[#1A1A1A] block mb-1";

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 z-[2000] animate-fadeIn"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-[2001] flex items-center justify-center p-4 pointer-events-none">
        <div 
          className="bg-white rounded-[12px] shadow-2xl w-full max-w-[500px] max-h-[90vh] overflow-hidden pointer-events-auto animate-slideUp"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-[#1E3A5F] text-white px-6 py-4 flex items-center justify-between">
            <div>
              <h2 className="font-poppins font-bold text-[18px]">Get a Quote</h2>
              <p className="text-white/70 text-[12px]">Step {step} of 4</p>
            </div>
            <button 
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <i className="fa-solid fa-xmark text-lg" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="h-1 bg-gray-200">
            <div 
              className="h-full bg-[#C9A227] transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
            {/* Step 1: Select Product */}
            {step === 1 && (
              <div className="animate-fadeIn">
                <h3 className="font-poppins font-semibold text-[16px] text-[#1A1A1A] mb-4">
                  <i className="fa-solid fa-box text-[#C9A227] mr-2" />
                  Select Product Category
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {Object.keys(productOptions).map((product) => (
                    <button
                      key={product}
                      onClick={() => handleProductSelect(product)}
                      className="p-4 border-2 border-[#E8E8E8] rounded-[8px] text-left hover:border-[#C9A227] hover:bg-[#C9A227]/5 transition-all group"
                    >
                      <i className={`fa-solid ${
                        product === "Turmeric" ? "fa-mortar-pestle" :
                        product === "Red Chilli" ? "fa-pepper-hot" :
                        product === "Mango" ? "fa-apple-whole" : "fa-seedling"
                      } text-[#C9A227] text-xl mb-2`} />
                      <div className="font-poppins font-semibold text-[14px] text-[#1A1A1A] group-hover:text-[#C9A227]">
                        {product}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Select Variety */}
            {step === 2 && selectedProduct && (
              <div className="animate-fadeIn">
                <button 
                  onClick={handleBack}
                  className="text-[#666] text-[13px] mb-4 hover:text-[#C9A227] transition-colors"
                >
                  <i className="fa-solid fa-arrow-left mr-1" /> Back to products
                </button>
                <h3 className="font-poppins font-semibold text-[16px] text-[#1A1A1A] mb-1">
                  <i className="fa-solid fa-list text-[#C9A227] mr-2" />
                  Select {selectedProduct} Type
                </h3>
                <p className="text-[13px] text-[#666] mb-4">Choose the specific variety or form you need</p>
                <div className="space-y-2">
                  {productOptions[selectedProduct as keyof typeof productOptions].map((variety) => (
                    <button
                      key={variety}
                      onClick={() => handleVarietySelect(variety)}
                      className="w-full p-3 border-2 border-[#E8E8E8] rounded-[8px] text-left hover:border-[#C9A227] hover:bg-[#C9A227]/5 transition-all flex items-center justify-between group"
                    >
                      <span className="font-medium text-[14px] text-[#1A1A1A] group-hover:text-[#C9A227]">
                        {variety}
                      </span>
                      <i className="fa-solid fa-chevron-right text-[#C9A227] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Select Quantity */}
            {step === 3 && (
              <div className="animate-fadeIn">
                <button 
                  onClick={handleBack}
                  className="text-[#666] text-[13px] mb-4 hover:text-[#C9A227] transition-colors"
                >
                  <i className="fa-solid fa-arrow-left mr-1" /> Back to varieties
                </button>
                <h3 className="font-poppins font-semibold text-[16px] text-[#1A1A1A] mb-1">
                  <i className="fa-solid fa-weight-scale text-[#C9A227] mr-2" />
                  Select Quantity
                </h3>
                <p className="text-[13px] text-[#666] mb-4">
                  <span className="text-[#1A1A1A] font-medium">{selectedProduct}</span> → {selectedVariety}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {quantityOptions.map((quantity) => (
                    <button
                      key={quantity}
                      onClick={() => handleQuantitySelect(quantity)}
                      className="p-3 border-2 border-[#E8E8E8] rounded-[8px] text-center hover:border-[#C9A227] hover:bg-[#C9A227]/5 transition-all group"
                    >
                      <span className="font-medium text-[14px] text-[#1A1A1A] group-hover:text-[#C9A227]">
                        {quantity}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Contact Details */}
            {step === 4 && (
              <div className="animate-fadeIn">
                <button 
                  onClick={handleBack}
                  className="text-[#666] text-[13px] mb-4 hover:text-[#C9A227] transition-colors"
                >
                  <i className="fa-solid fa-arrow-left mr-1" /> Back to quantity
                </button>
                <h3 className="font-poppins font-semibold text-[16px] text-[#1A1A1A] mb-1">
                  <i className="fa-solid fa-user text-[#C9A227] mr-2" />
                  Your Details
                </h3>
                
                {/* Summary */}
                <div className="bg-[#F5F7FA] rounded-[8px] p-3 mb-4 text-[13px]">
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-[#1E3A5F] text-white px-2 py-1 rounded">{selectedProduct}</span>
                    <span className="bg-[#C9A227] text-white px-2 py-1 rounded">{selectedVariety}</span>
                    <span className="bg-[#2E7D32] text-white px-2 py-1 rounded">{selectedQuantity}</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={label}>Full Name *</label>
                      <input className="field" name="name" required placeholder="Your name" />
                    </div>
                    <div>
                      <label className={label}>Company</label>
                      <input className="field" name="company" placeholder="Company name" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={label}>Email *</label>
                      <input type="email" className="field" name="email" required placeholder="your@email.com" />
                    </div>
                    <div>
                      <label className={label}>Phone / WhatsApp</label>
                      <input className="field" name="phone" placeholder="+91 00000 00000" />
                    </div>
                  </div>
                  <div>
                    <label className={label}>Destination Country</label>
                    <input className="field" name="country" placeholder="e.g. UAE, USA, UK" />
                  </div>
                  <div>
                    <label className={label}>Additional Details</label>
                    <textarea className="field" name="message" rows={3} placeholder="Quality specs, packaging preferences, delivery timeline..." />
                  </div>
                  
                  {status && (
                    <p className={`text-[13px] rounded p-3 ${status.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                      {status.text}
                    </p>
                  )}

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-[48px] bg-[#C9A227] hover:bg-[#B8911F] disabled:bg-[#C9A227]/60 disabled:cursor-not-allowed text-white font-poppins font-semibold text-[14px] rounded-[6px] transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <i className="fa-solid fa-spinner fa-spin mr-2" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-paper-plane mr-2" />
                        Send Quote Request
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
