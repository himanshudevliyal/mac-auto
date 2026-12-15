"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowRight,
  Handshake,
  Landmark,
  Loader2,
  MapPin,
  MessageSquare,
  Phone,
  Store,
  Tag,
  Truck,
  User,
  Check,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ENQUIRY_FORMS, ORGANIZATION_ID } from "@/lib/enquiry-forms-config";

const ICONS = {
  store: Store,
  handshake: Handshake,
  tag: Tag,
  truck: Truck,
  landmark: Landmark,
  message: MessageSquare,
};

// embedded: use inside another layout (no heading / section padding, 2 columns)
// fullWidth: with embedded, keep 3 columns on large screens
// onSelect: if given, called with the clicked form instead of opening its popup here
// compact: small cards (used in the popup so it fits without scrolling)
export default function EnquiryForms({
  embedded = false,
  fullWidth = false,
  compact = false,
  onSelect,
}) {
  const [active, setActive] = useState(null);
  const select = onSelect || setActive;

  return (
    <section className={embedded ? "" : "py-16"}>
      <div className={embedded ? "" : "container max-w-6xl mx-auto px-4"}>
        {!embedded && (
          <div className="text-center mb-12">
            <h2 className="mb-3">How can we help you?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Select the enquiry that matches your requirement. Our team will
              contact you shortly.
            </p>
          </div>
        )}

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            compact ? "gap-4" : "gap-6"
          } ${
            embedded && !fullWidth ? "" : "lg:grid-cols-3"
          }`}
        >
          {ENQUIRY_FORMS.map((f) => {
            const Icon = ICONS[f.icon] || MessageSquare;
            if (compact) {
              return (
                <button
                  key={f.slug}
                  type="button"
                  onClick={() => select(f)}
                  className="group text-left bg-white rounded-xl border border-gray-200 p-5 hover:border-green-600 hover:bg-green-50/40 transition-colors flex items-start gap-4 cursor-pointer"
                >
                  <span className="w-12 h-12 shrink-0 rounded-lg bg-green-50 text-green-600 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-lg text-gray-900 leading-snug">
                        {f.title}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0 text-green-700 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <span className="block text-gray-600 text-sm mt-1.5 line-clamp-2">
                      {f.description}
                    </span>
                  </span>
                </button>
              );
            }
            return (
              <button
                key={f.slug}
                type="button"
                onClick={() => select(f)}
                className="group text-left bg-white rounded-2xl border border-gray-200 p-6 hover:border-green-600 hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
              >
                <span className="w-14 h-14 rounded-xl bg-green-50 text-green-600 flex items-center justify-center mb-5 group-hover:bg-green-600 group-hover:text-white transition-colors">
                  <Icon className="w-7 h-7" />
                </span>
                <h3 className="text-xl font-bold mb-2 text-gray-900">
                  {f.title}
                </h3>
                <p className="text-gray-600 text-sm mb-6 flex-1">
                  {f.description}
                </p>
                <span className="inline-flex items-center gap-2 text-green-700 font-semibold">
                  Enquire Now
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {!onSelect && (
        <EnquiryFormDialog config={active} onClose={() => setActive(null)} />
      )}
    </section>
  );
}

// Button that opens a popup with all enquiry cards; clicking a card
// closes it and opens that form's popup.
export function EnquiryButton({ className = "btn", children, onClick }) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [active, setActive] = useState(null);

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => {
          onClick?.();
          setPickerOpen(true);
        }}
      >
        {children || "Enquire Now"}
      </button>

      <Dialog open={pickerOpen} onOpenChange={setPickerOpen}>
        <DialogContent className="sm:max-w-5xl max-h-[90vh] overflow-y-auto bg-white border border-gray-200 p-5 sm:p-8 z-[9999]">
          <DialogHeader>
            <DialogTitle className="text-xl sm:text-2xl">
              How can we help you?
            </DialogTitle>
            <DialogDescription>
              Select the enquiry that matches your requirement.
            </DialogDescription>
          </DialogHeader>
          <EnquiryForms
            embedded
            fullWidth
            compact
            onSelect={(f) => {
              setPickerOpen(false);
              setActive(f);
            }}
          />
        </DialogContent>
      </Dialog>

      <EnquiryFormDialog config={active} onClose={() => setActive(null)} />
    </>
  );
}

// Popup with one enquiry form. Pass `config` (from ENQUIRY_FORMS) or `slug`.
// Open when config/slug is set; onClose is called when it closes.
export function EnquiryFormDialog({ config, slug, open = true, onClose }) {
  const form = config || ENQUIRY_FORMS.find((f) => f.slug === slug);
  const isOpen = !!form && open;

  return (
    <Dialog open={isOpen} onOpenChange={(o) => !o && onClose?.()}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-gray-200 p-5 sm:p-8 z-[9999]">
        {form && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl">{form.title}</DialogTitle>
              <DialogDescription>{form.description}</DialogDescription>
            </DialogHeader>
            <LeadForm key={form.slug} config={form} onDone={onClose} />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function LeadForm({ config, onDone }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const defaultValues = {
    name: "",
    contact: "",
    city: "",
    state: "",
    pin_code: "",
  };
  config.questions.forEach((q) => {
    defaultValues[q.key] = q.type === "multi" ? [] : "";
  });

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    const k = (field) => `${config.prefix}_${field}`;

    const payload = {
      // Standard lead fields
      fullname: data.name.trim(),
      mobile_number: `+91${data.contact}`,
      city: data.city.trim(),
      state: data.state.trim(),
      lead_type: 1,
      pipeline_id: config.pipelineId,
      stage_id: config.stageId,
      form_id: config.formId,
      organization_id: ORGANIZATION_ID,
      source: "Website",
    };

    // Form-specific custom fields
    if (config.customerFields) {
      payload[k("name")] = data.name.trim();
      payload[k("contact")] = data.contact;
      payload[k("city")] = data.city.trim();
      payload[k("state")] = data.state.trim();
      payload[k("pin_code")] = data.pin_code.trim();
    }
    config.questions.forEach((q) => {
      const v = data[q.key];
      payload[k(q.key)] = Array.isArray(v) ? v : (v || "").trim();
    });
    Object.entries(config.hidden || {}).forEach(([field, value]) => {
      payload[k(field)] = value;
    });

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_LEAD_API}/v1/leads/external-lead`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to submit enquiry.");
      }

      toast.success("Your enquiry has been submitted successfully.");
      onDone?.();
      router.push("/thank-you");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Submission failed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const err = (name) =>
    errors[name] && (
      <p className="text-sm text-red-500 mt-1">{errors[name].message}</p>
    );

  const labelCls =
    "text-sm font-medium text-gray-700 flex items-center gap-2 mb-2";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Customer details */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-4 border-b pb-2">
          Your Details
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>
              <User className="w-4 h-4 text-green-600" /> Name *
            </label>
            <Input
              placeholder="Enter your full name"
              {...register("name", {
                validate: (v) =>
                  v.trim().length >= 2 || "Please enter your name",
              })}
            />
            {err("name")}
          </div>
          <div>
            <label className={labelCls}>
              <Phone className="w-4 h-4 text-green-600" /> Contact Number *
            </label>
            <Input
              type="tel"
              maxLength={10}
              placeholder="9999999999"
              {...register("contact", {
                required: "Phone number is required",
                pattern: {
                  value: /^[6-9]\d{9}$/,
                  message: "Enter a valid 10-digit mobile number",
                },
              })}
            />
            {err("contact")}
          </div>
          <div>
            <label className={labelCls}>
              <MapPin className="w-4 h-4 text-green-600" /> City *
            </label>
            <Input
              placeholder="Enter your city"
              {...register("city", {
                validate: (v) => v.trim().length > 0 || "City is required",
              })}
            />
            {err("city")}
          </div>
          <div>
            <label className={labelCls}>
              <MapPin className="w-4 h-4 text-green-600" /> State *
            </label>
            <Input
              placeholder="Enter your state"
              {...register("state", {
                validate: (v) => v.trim().length > 0 || "State is required",
              })}
            />
            {err("state")}
          </div>
          {config.customerFields && (
            <div>
              <label className={labelCls}>
                <MapPin className="w-4 h-4 text-green-600" /> Pin Code
              </label>
              <Input
                maxLength={6}
                placeholder="e.g. 121001"
                {...register("pin_code", {
                  pattern: {
                    value: /^(\d{6})?$/,
                    message: "Enter a valid 6-digit pin code",
                  },
                })}
              />
              {err("pin_code")}
            </div>
          )}
        </div>
      </div>

      {/* Form-specific questions */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-4 border-b pb-2">
          {config.sectionTitle}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {config.questions.map((q) => {
            const rules = q.required
              ? {
                  validate: (v) =>
                    (Array.isArray(v) ? v.length > 0 : v.trim().length > 0) ||
                    "This field is required",
                }
              : {};
            const wide = q.type === "textarea" || q.type === "multi";
            return (
              <div key={q.key} className={wide ? "md:col-span-2" : ""}>
                <label className={labelCls}>
                  {q.label}
                  {q.required ? " *" : ""}
                </label>

                {q.type === "textarea" && (
                  <Textarea
                    rows={3}
                    placeholder={q.placeholder}
                    {...register(q.key, rules)}
                  />
                )}

                {(q.type === "choice" || q.type === "multi") && (
                  <Controller
                    name={q.key}
                    control={control}
                    rules={rules}
                    render={({ field }) => (
                      <div className="flex flex-wrap gap-2">
                        {q.options.map((opt) => {
                          const selected =
                            q.type === "multi"
                              ? field.value.includes(opt)
                              : field.value === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                if (q.type === "multi") {
                                  field.onChange(
                                    selected
                                      ? field.value.filter((x) => x !== opt)
                                      : [...field.value, opt],
                                  );
                                } else {
                                  field.onChange(selected ? "" : opt);
                                }
                              }}
                              className={`px-4 py-2 rounded-full border text-sm transition-colors inline-flex items-center gap-1 cursor-pointer ${
                                selected
                                  ? "bg-green-600 border-green-600 text-white"
                                  : "bg-white border-gray-300 text-gray-700 hover:border-green-600"
                              }`}
                            >
                              {selected && <Check className="w-3.5 h-3.5" />}
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  />
                )}

                {!q.type && (
                  <Input
                    placeholder={q.placeholder}
                    {...register(q.key, rules)}
                  />
                )}
                {err(q.key)}
              </div>
            );
          })}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn flex items-center gap-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Submitting...
          </>
        ) : (
          "Submit Enquiry"
        )}
      </button>
    </form>
  );
}
