import { useState, useEffect } from "react";
import { type WebsiteTemplate, type TemplateEditableField } from "@/data/templates";
import { cn } from "@/lib/cn";
import {
  X,
  CheckCircle2,
  MessageCircle,
  AlertCircle,
  UploadCloud,
  Sparkles,
  ShoppingBag,
  Star,
  Sliders,
  Check,
  Trash2,
  Image as ImageIcon
} from "lucide-react";

type TemplateOrderModalProps = {
  template: WebsiteTemplate | null;
  isOpen: boolean;
  onClose: () => void;
};

export type UploadedPhoto = {
  name: string;
  dataUrl: string;
  size: number;
};

// Client-side high quality image compressor
function resizeImageToBase64(file: File, maxWidth = 900, maxHeight = 900, quality = 0.75): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve((e.target?.result as string) || "");
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve(dataUrl);
      };
      img.onerror = () => resolve((e.target?.result as string) || "");
      img.src = e.target?.result as string;
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

export function TemplateOrderModal({
  template,
  isOpen,
  onClose,
}: TemplateOrderModalProps) {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [photoChange, setPhotoChange] = useState<"no" | "yes">("no");
  const [uploadedPhotos, setUploadedPhotos] = useState<UploadedPhoto[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  // Initialize or reset formData when template opens
  useEffect(() => {
    if (template) {
      const initialData: Record<string, string> = {};
      template.editableFields.forEach((field) => {
        initialData[field.key] = field.defaultValue || "";
      });
      setFormData(initialData);
      setErrors({});
      setPhotoChange("no");
      setUploadedPhotos([]);
      setIsSubmitted(false);
      setOrderId(null);
      setCustomerName("");
      setCustomerPhone("");
    }
  }, [template, isOpen]);

  if (!isOpen || !template) return null;

  const handleFieldChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const maxPhotos = template.maxPhotos || 1;

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const availableSlots = maxPhotos - uploadedPhotos.length;
    if (availableSlots <= 0) {
      e.target.value = "";
      return;
    }

    setIsUploading(true);
    const newPhotos: UploadedPhoto[] = [];
    const filesToProcess = Array.from(files).slice(0, availableSlots);

    for (const file of filesToProcess) {
      try {
        const dataUrl = await resizeImageToBase64(file);
        newPhotos.push({
          name: file.name,
          dataUrl,
          size: file.size
        });
      } catch (err) {
        console.error("Failed to process photo:", file.name, err);
      }
    }

    setUploadedPhotos((prev) => [...prev, ...newPhotos].slice(0, maxPhotos));
    setIsUploading(false);
    e.target.value = "";
  };

  const removePhoto = (index: number) => {
    setUploadedPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    // Validate all required editable fields
    template.editableFields.forEach((field) => {
      if (field.required && !formData[field.key]?.trim()) {
        newErrors[field.key] = `${field.label} is required`;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const generatedOrderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(generatedOrderId);

    const senderDisplay = customerName.trim() || formData.senderName || formData.directorName || "Customer";
    const receiverDisplay = formData.receiverName || formData.starName || formData.birthdayPersonName || "Recipient";

    // Auto-generate clean unique slug for the client's live website
    const cleanRec = (receiverDisplay || "surprise").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 10);
    const cleanSlug = `${cleanRec || "surprise"}-${generatedOrderId.slice(-4).toLowerCase()}`;

    // Supabase credentials for instant cloud sync
    const supabaseUrl = "https://jbgygpuoiqgfklqorrns.supabase.co/rest/v1/personalized_links";
    const supabaseKey = "sb_publishable_bVu5Htub3D0BrWW4f8yvYA_xPUNMgtQ";

    // 1. Order payload with full customization details and photos
    const orderPayload = {
      slug: `order-${generatedOrderId.toLowerCase()}`,
      template_id: template.id,
      sender_name: senderDisplay,
      receiver_name: receiverDisplay,
      is_active: false,
      custom_data: {
        is_order: true,
        orderId: generatedOrderId,
        generatedSlug: cleanSlug,
        templateId: template.id,
        templateName: template.name,
        templateCategory: template.category,
        customerName: senderDisplay,
        customerPhone: customerPhone.trim(),
        price: `${template.currency}${template.price}`,
        customization: formData,
        photos: uploadedPhotos,
        photosCount: uploadedPhotos.length,
        status: "ready", // Automatically generated!
        createdAt: new Date().toISOString()
      }
    };

    // 2. Automatically generate the live client personalized website link immediately!
    const mappedPhotos: Record<string, string> = {};
    for (let i = 0; i < 14; i++) {
      const key = `photo${i + 1}`;
      mappedPhotos[key] = uploadedPhotos[i]?.dataUrl || formData[key] || "";
    }

    const liveLinkPayload = {
      slug: cleanSlug,
      template_id: template.id,
      sender_name: senderDisplay,
      receiver_name: receiverDisplay,
      is_active: true,
      custom_data: {
        ...formData,
        ...mappedPhotos,
        orderId: generatedOrderId,
        photos: uploadedPhotos,
        photo: uploadedPhotos[0]?.dataUrl || formData.photo || "",
        photo2: uploadedPhotos[1]?.dataUrl || formData.photo2 || "",
        photo3: uploadedPhotos[2]?.dataUrl || formData.photo3 || ""
      }
    };

    // Post both order & auto-generated live link in parallel to Supabase Cloud
    Promise.all([
      fetch(supabaseUrl, {
        method: "POST",
        headers: {
          "apikey": supabaseKey,
          "Authorization": `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          "Prefer": "return=minimal"
        },
        body: JSON.stringify(orderPayload)
      }),
      fetch(supabaseUrl, {
        method: "POST",
        headers: {
          "apikey": supabaseKey,
          "Authorization": `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          "Prefer": "return=minimal"
        },
        body: JSON.stringify(liveLinkPayload)
      })
    ]).catch((err) => {
      console.warn("Could not save to Supabase cloud:", err);
    });

    // Also backup to localStorage if available
    try {
      const existing = JSON.parse(localStorage.getItem("codewithabby_placed_orders") || "[]");
      existing.unshift(orderPayload);
      localStorage.setItem("codewithabby_placed_orders", JSON.stringify(existing));
    } catch (e) {}

    // Construct the crisp, clean WhatsApp message without messy long letters
    const messageLines = [
      `👋 Hi Abby! Maine website par ek naya order place kiya hai:`,
      ``,
      `📌 *Template:* ${template.name}`,
      `🆔 *Order ID:* #${generatedOrderId}`,
      `👤 *My Name:* ${senderDisplay}`,
      ...(customerPhone ? [`📱 *WhatsApp:* ${customerPhone.trim()}`] : []),
      `💰 *Price:* ${template.currency}${template.price}`,
      ...(uploadedPhotos.length > 0 ? [`📸 *Photos:* ${uploadedPhotos.length} photo(s) website par upload ho gayi hain ✅`] : []),
      ``,
      `✅ Meri saari customization details aur photos aapki website ke Admin Panel par bhej di gayi hain.`,
      `Kripya mera order check karke UPI QR code aur website link share karein! 🚀`
    ];

    const encodedText = encodeURIComponent(messageLines.join("\n"));
    const whatsappUrl = `https://wa.me/917055859219?text=${encodedText}`;

    setIsSubmitted(true);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
    >
      <div
        className="relative w-full max-w-xl my-6 overflow-hidden rounded-3xl border border-white/15 bg-neutral-950 p-5 sm:p-7 text-white shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ambient glow */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#E44C1F]/20 blur-3xl"
          aria-hidden
        />

        {/* Close Button */}
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-neutral-400 hover:bg-white/20 hover:text-white transition-all cursor-pointer"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {!isSubmitted ? (
          <div>
            {/* Header info with sales count & rating */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E44C1F]">
              <span className="inline-flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Customize & Order • {template.currency}{template.price} Only</span>
              </span>
              <span className="text-neutral-500">•</span>
              <span className="inline-flex items-center gap-1 text-emerald-400 font-mono">
                <ShoppingBag className="h-3 w-3" />
                <span>{template.ordersCount.toLocaleString()}+ Bought</span>
              </span>
              <span className="text-neutral-500">•</span>
              <span className="inline-flex items-center gap-1 text-amber-400">
                <Star className="h-3 w-3 fill-amber-400" />
                <span>{template.rating} ({template.reviewsCount})</span>
              </span>
            </div>

            <h3 id="order-modal-title" className="font-display mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {template.name}
            </h3>

            <p className="mt-1 text-xs text-neutral-400">
              Customize everything below. Every field marked with <span className="text-[#E44C1F] font-bold">*</span> is editable and will be custom-built into your private website link!
            </p>

            {/* Editable Fields Section Callout */}
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2 text-xs text-neutral-300">
              <Sliders className="h-4 w-4 text-[#EE95BB] shrink-0" />
              <span>
                <strong className="text-white">All Editable Elements:</strong> Names, letters, dates, questions & custom stats can be customized here.
              </span>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 max-h-[60vh] overflow-y-auto pr-1">
              {/* Optional Contact Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3 rounded-2xl bg-white/[0.02] border border-white/10">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Your Name <span className="text-neutral-500">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Rahul"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#E44C1F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Your WhatsApp No. <span className="text-neutral-500">(Optional)</span>
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="e.g. +91 9876543210"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#E44C1F]"
                  />
                </div>
              </div>

              {/* Dynamic Editable Fields List */}
              <div className="space-y-3">
                {template.editableFields.map((field) => (
                  <div key={field.key}>
                    <label className="block text-xs font-medium text-neutral-200 mb-1">
                      {field.label} {field.required && <span className="text-[#E44C1F]">*</span>}
                    </label>

                    {field.type === "textarea" ? (
                      <textarea
                        rows={3}
                        value={formData[field.key] || ""}
                        onChange={(e) => handleFieldChange(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        className={cn(
                          "w-full rounded-xl border bg-white/[0.04] px-3.5 py-2 text-xs sm:text-sm text-white placeholder-neutral-500 outline-none transition-all focus:border-[#E44C1F] focus:bg-white/[0.08]",
                          errors[field.key] ? "border-red-500/80 bg-red-500/[0.05]" : "border-white/10"
                        )}
                      />
                    ) : (
                      <input
                        type="text"
                        value={formData[field.key] || ""}
                        onChange={(e) => handleFieldChange(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        className={cn(
                          "w-full rounded-xl border bg-white/[0.04] px-3.5 py-2 text-xs sm:text-sm text-white placeholder-neutral-500 outline-none transition-all focus:border-[#E44C1F] focus:bg-white/[0.08]",
                          errors[field.key] ? "border-red-500/80 bg-red-500/[0.05]" : "border-white/10"
                        )}
                      />
                    )}

                    {errors[field.key] && (
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-red-400">
                        <AlertCircle className="h-3 w-3 shrink-0" />
                        <span>{errors[field.key]}</span>
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Photo Change Preference & Exact Photo Upload Limit */}
              {template.customizationFields?.photoChange && (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
                    <span className="block text-xs font-medium text-neutral-200">
                      Do you want to include custom personal photos?
                    </span>
                    <span className="text-[11px] font-mono text-[#EE95BB] bg-[#EE95BB]/10 border border-[#EE95BB]/20 px-2 py-0.5 rounded-md">
                      {maxPhotos === 1 ? "1 Photo Supported" : `Max ${maxPhotos} Photos Supported`}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="flex items-center gap-2 cursor-pointer text-xs text-neutral-300">
                      <input
                        type="radio"
                        name="photoChange"
                        value="no"
                        checked={photoChange === "no"}
                        onChange={() => setPhotoChange("no")}
                        className="accent-[#E44C1F]"
                      />
                      <span>No (Use cute animated illustrations)</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer text-xs text-neutral-300">
                      <input
                        type="radio"
                        name="photoChange"
                        value="yes"
                        checked={photoChange === "yes"}
                        onChange={() => setPhotoChange("yes")}
                        className="accent-[#E44C1F]"
                      />
                      <span className="text-[#E44C1F] font-semibold">
                        {maxPhotos === 1 ? "Yes, add 1 personal photo" : `Yes, add photos (Up to ${maxPhotos})`}
                      </span>
                    </label>
                  </div>

                  {photoChange === "yes" && (
                    <div className="mt-3 pt-3 border-t border-white/10 animate-fadeIn space-y-2.5">
                      {/* Photos Upload Dropzone */}
                      {uploadedPhotos.length < maxPhotos ? (
                        <label className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/20 bg-white/[0.03] p-4 text-xs text-neutral-300 cursor-pointer hover:bg-white/[0.06] hover:border-[#E44C1F]/60 transition-all text-center">
                          <UploadCloud className="h-6 w-6 text-[#E44C1F]" />
                          <span className="font-medium text-white">
                            {isUploading
                              ? "Processing photo..."
                              : maxPhotos === 1
                              ? "Click to choose 1 photo"
                              : `Click to choose photos (${uploadedPhotos.length}/${maxPhotos} selected)`}
                          </span>
                          <span className="text-[11px] text-neutral-400">
                            JPG, PNG, WebP • {maxPhotos === 1 ? "Select 1 personal photo" : `Select up to ${maxPhotos - uploadedPhotos.length} more photo${maxPhotos - uploadedPhotos.length > 1 ? "s" : ""}`}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            multiple={maxPhotos > 1}
                            disabled={isUploading}
                            onChange={handlePhotoSelect}
                            className="hidden"
                          />
                        </label>
                      ) : (
                        <div className="flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-400">
                          <span className="flex items-center gap-1.5 font-medium">
                            <Check className="h-4 w-4" /> All {maxPhotos} photo{maxPhotos > 1 ? "s" : ""} added ({maxPhotos}/{maxPhotos})
                          </span>
                          <button
                            type="button"
                            onClick={() => setUploadedPhotos([])}
                            className="text-[11px] text-neutral-400 hover:text-white underline cursor-pointer"
                          >
                            Change all
                          </button>
                        </div>
                      )}

                      {/* Uploaded Photos Gallery Preview */}
                      {uploadedPhotos.length > 0 && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs text-neutral-300">
                            <span className="text-emerald-400 font-medium">
                              ✓ {uploadedPhotos.length} of {maxPhotos} Photo{uploadedPhotos.length > 1 ? "s" : ""} Attached
                            </span>
                            <button
                              type="button"
                              onClick={() => setUploadedPhotos([])}
                              className="text-neutral-500 hover:text-red-400 text-[11px] transition cursor-pointer"
                            >
                              Clear all
                            </button>
                          </div>

                          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                            {uploadedPhotos.map((photo, idx) => (
                              <div
                                key={idx}
                                className="group relative aspect-square rounded-xl overflow-hidden border border-white/20 bg-neutral-900"
                              >
                                <img
                                  src={photo.dataUrl}
                                  alt={photo.name}
                                  className="w-full h-full object-cover"
                                />
                                <span className="absolute top-1 left-1 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-mono text-neutral-300">
                                  #{idx + 1}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => removePhoto(idx)}
                                  className="absolute top-1 right-1 p-1 rounded-full bg-black/70 text-white hover:bg-red-600 transition cursor-pointer opacity-80 group-hover:opacity-100"
                                  title="Remove photo"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                                <span className="absolute bottom-0 inset-x-0 bg-black/70 text-[9px] text-neutral-300 px-1 py-0.5 truncate text-center block">
                                  {photo.name}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Price Breakdown */}
              <div className="flex items-center justify-between rounded-xl bg-white/[0.03] px-4 py-2.5 border border-white/[0.08]">
                <div>
                  <span className="text-xs text-neutral-400 block">Total price with customization</span>
                  <span className="text-lg font-bold tabular-nums text-white">
                    {template.currency}{template.price}
                    <span className="ml-2 text-xs text-neutral-500 tabular-nums line-through">
                      {template.currency}{template.originalPrice}
                    </span>
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-mono text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20 block">
                    80% off • Direct UPI
                  </span>
                  <span className="text-[10px] text-neutral-400 mt-0.5 block">
                    {template.ordersCount.toLocaleString()}+ customized
                  </span>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isUploading}
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#E44C1F] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#eb5a2f] transition-colors duration-150 cursor-pointer disabled:opacity-50"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Order on WhatsApp • {template.currency}{template.price}</span>
              </button>

              <p className="text-center text-[11px] text-neutral-400 leading-relaxed pb-1">
                All photos & customization messages will be delivered to Abby's Admin Panel.
              </p>
            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="py-6 text-center space-y-4 animate-fadeIn">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
            </div>

            <h3 className="font-display text-2xl font-bold text-white">
              Order Received & Photos Saved!
            </h3>

            <p className="text-xs sm:text-sm text-neutral-300 max-w-sm mx-auto leading-relaxed">
              Your order brief and <strong>{uploadedPhotos.length} photo(s)</strong> have been submitted directly to Abby's platform.
            </p>

            <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 text-left text-xs text-neutral-400 space-y-1.5 max-w-sm mx-auto">
              <p>• <strong>Order ID:</strong> <span className="font-mono text-amber-400 font-bold">#{orderId}</span></p>
              <p>• <strong>Template:</strong> {template.name}</p>
              <p>• <strong>Photos Uploaded:</strong> <span className="text-emerald-400 font-semibold">{uploadedPhotos.length} photo(s) saved</span></p>
              <p>• <strong>Total Price:</strong> {template.currency}{template.price}</p>
              <p className="text-emerald-400 pt-1">
                Note: No payment was deducted yet. Abby will verify your photos and customization, and send the UPI QR code on WhatsApp.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="inline-flex items-center justify-center rounded-full bg-[#E44C1F] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#ff5d2e] transition-all cursor-pointer"
              >
                <span>Done</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
