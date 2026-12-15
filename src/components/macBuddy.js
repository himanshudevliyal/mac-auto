"use client";

import { useState, useEffect, useRef } from "react";
import {
  MessageCircle,
  X,
  Zap,
  ChevronRight,
  Handshake,
  Landmark,
  MessageSquare,
  Store,
  Tag,
  Truck,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { EnquiryFormDialog } from "@/components/enquiry-forms";
import { ENQUIRY_FORMS } from "@/lib/enquiry-forms-config";

const ICONS = {
  store: Store,
  handshake: Handshake,
  tag: Tag,
  truck: Truck,
  landmark: Landmark,
  message: MessageSquare,
};

// Floating WhatsApp button: opens a list of all enquiry forms;
// clicking one opens that form in a popup.
export default function MacBuddy() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeForm, setActiveForm] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const openForm = (form) => {
    setIsOpen(false);
    setActiveForm(form);
  };

  return (
    <>
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50" ref={dropdownRef}>
        {/* Floating button */}
        <button
          onClick={() => setIsOpen((o) => !o)}
          className="group relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full shadow-2xl text-white transition-transform duration-300 hover:scale-110 active:scale-95 bg-green-500"
          aria-label={isOpen ? "Close enquiry menu" : "Open enquiry menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X size={28} />
          ) : (
            <div className="relative">
              <FaWhatsapp
                size={28}
                className="transition-transform duration-200 group-hover:rotate-12"
              />
              <div
                className="absolute -right-1 -top-1 h-3 w-3 rounded-full shadow-lg animate-pulse"
                style={{ backgroundColor: "#7BBF48" }}
              ></div>
            </div>
          )}
        </button>

        {/* Dropdown: list of enquiry forms */}
        {isOpen && (
          <div className="absolute bottom-16 sm:bottom-20 right-0 w-[calc(100vw-2rem)] max-w-sm origin-bottom-right overflow-hidden rounded-3xl bg-white shadow-2xl border border-gray-200 animate-in slide-in-from-bottom-4 fade-in-0">
            {/* Header */}
            <div className="p-4 sm:p-5 bgThree">
              <div className="flex items-center">
                <div className="mr-3 rounded-full bg-white/20 p-2.5">
                  <FaWhatsapp size={22} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    How can we help you?
                  </h3>
                  <p className="text-sm text-white/80">
                    Select your enquiry type
                  </p>
                </div>
              </div>
            </div>

            {/* Form list */}
            <ul className="max-h-[50vh] overflow-y-auto p-2">
              {ENQUIRY_FORMS.map((f) => {
                const Icon = ICONS[f.icon] || MessageSquare;
                return (
                  <li key={f.slug}>
                    <button
                      type="button"
                      onClick={() => openForm(f)}
                      className="group w-full flex items-center gap-3 rounded-xl p-3 text-left hover:bg-green-50 transition-colors cursor-pointer"
                    >
                      <span className="w-10 h-10 shrink-0 rounded-lg bg-green-50 text-green-600 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="flex-1 font-medium text-gray-900 text-sm sm:text-base">
                        {f.title}
                      </span>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600" />
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* WhatsApp chat */}
            <div className="p-4 border-t border-gray-200">
              <a
                href={`https://api.whatsapp.com/send/?phone=919990018193&text=${encodeURIComponent(
                  "Hello MACK EV Team! \n\nI am interested in your electric vehicles. Please share details about your available models, pricing, specifications and dealership opportunities."
                )}&type=phone_number&app_absent=0`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-4 py-3 font-semibold text-white rounded-2xl transition-transform duration-300 hover:scale-[1.02] active:scale-95 bgThree"
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
              </a>
              <div className="mt-2 flex items-center justify-center gap-2 text-xs text-gray-500">
                <Zap size={14} style={{ color: "#7BBF48" }} />
                <span>Usually responds within minutes</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Selected form popup */}
      <EnquiryFormDialog
        config={activeForm}
        onClose={() => setActiveForm(null)}
      />
    </>
  );
}
