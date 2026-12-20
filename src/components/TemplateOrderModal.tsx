import { useState, useEffect, useRef } from "react";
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
  QrCode,
  ShieldCheck,
  ArrowLeft,
  Mail,
  Phone,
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
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [photoChange, setPhotoChange] = useState<"no" | "yes">("no");
  const [uploadedPhotos, setUploadedPhotos] = useState<UploadedPhoto[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [step, setStep] = useState<"form" | "checkout" | "upi_payment" | "submitted">("form");
  const [vipPack, setVipPack] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"whatsapp" | "upi">("whatsapp");
  const [orderId, setOrderId] = useState<string | null>(null);
  const [generatedSlug, setGeneratedSlug] = useState<string>("");
  const [utrNumber, setUtrNumber] = useState("");
  const [paymentScreenshot, setPaymentScreenshot] = useState<UploadedPhoto | null>(null);
  const [isVerifyingPayment, setIsVerifyingPayment] = useState(false);
  const [whatsappNotifyUrl, setWhatsappNotifyUrl] = useState<string>("");
  const [referralCode, setReferralCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{
    id: string;
    code: string;
    discountAmount: number;
    maxUses: number;
    usedCount: number;
    customData: Record<string, unknown>;
  } | null>(null);
  const [promoError, setPromoError] = useState("");
  const [applyingPromo, setApplyingPromo] = useState(false);
  const [isSavingOrder, setIsSavingOrder] = useState(false);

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
      setStep("form");
      setPaymentMethod("whatsapp");
      setOrderId(null);
      setGeneratedSlug("");
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setUtrNumber("");
      setPaymentScreenshot(null);
      setIsVerifyingPayment(false);
      setWhatsappNotifyUrl("");
      setReferralCode("");
      setAppliedPromo(null);
      setPromoError("");
      setApplyingPromo(false);
      setIsSavingOrder(false);
      setVipPack(false);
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

  const SUPABASE_URL = "https://jbgygpuoiqgfklqorrns.supabase.co/rest/v1/personalized_links";
  const SUPABASE_KEY = "sb_publishable_bVu5Htub3D0BrWW4f8yvYA_xPUNMgtQ";

  const supabaseHeaders = {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    "Content-Type": "application/json",
    Prefer: "return=representation",
  };

  const vipAddonPrice = vipPack ? 50 : 0;
  const finalPrice = Math.max(1, template.price + vipAddonPrice - (appliedPromo?.discountAmount || 0));

  const isBouquetTemplate = template.id === "moonlit-sakura-bouquet";

  const getBouquetShareUrl = (cleanSlug: string, receiverDisplay: string, senderDisplay: string) => {
    const params = new URLSearchParams({
      to: receiverDisplay,
      from: senderDisplay,
      slug: cleanSlug,
    });
    return {
      codwithabbyUrl: `https://codwithabby.vercel.app/p/${cleanSlug}`,
      githubPagesUrl: `https://codewithabby07.github.io/moonlit-sakura/?${params.toString()}`,
    };
  };

  const buildOrderCustomData = (
    currentOrderId: string,
    cleanSlug: string,
    method: "whatsapp" | "upi",
    paymentStatus: string,
    extraData?: Record<string, unknown>,
    orderPhotosOverride?: UploadedPhoto[]
  ) => {
    const senderDisplay = customerName.trim() || formData.senderName || formData.directorName || "Customer";
    const receiverDisplay = formData.receiverName || formData.starName || formData.birthdayPersonName || "Recipient";
    const photosForOrder = orderPhotosOverride ?? uploadedPhotos;
    const bouquetLinks = isBouquetTemplate
      ? getBouquetShareUrl(cleanSlug, receiverDisplay, senderDisplay)
      : null;

    return {
      is_order: true,
      orderId: currentOrderId,
      generatedSlug: cleanSlug,
      templateId: template.id,
      templateName: template.name,
      templateCategory: template.category,
      customerName: senderDisplay,
      customerPhone: customerPhone.trim(),
      customerWhatsapp: customerPhone.trim(),
      customerEmail: customerEmail.trim(),
      paymentMethod: method,
      paymentStatus,
      price: `${template.currency}${finalPrice}`,
      amountPaid: `${template.currency}${finalPrice}`,
      vipPack,
      vipAddonPrice,
      ...(appliedPromo ? { referralCode: appliedPromo.code, discountAmount: appliedPromo.discountAmount } : {}),
      customization: {
        ...formData,
        ...(bouquetLinks
          ? {
              bouquetShareLink: bouquetLinks.codwithabbyUrl,
              directBouquetLink: bouquetLinks.githubPagesUrl,
            }
          : {}),
      },
      ...(bouquetLinks ? { bouquetUrl: bouquetLinks.codwithabbyUrl, directBouquetUrl: bouquetLinks.githubPagesUrl } : {}),
      photos: photosForOrder,
      photosCount: photosForOrder.length,
      status: "pending",
      createdAt: new Date().toISOString(),
      ...extraData,
    };
  };

  const handleApplyPromo = async () => {
    const clean = referralCode.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
    if (!clean) {
      setPromoError("Enter a referral code");
      return;
    }
    setPromoError("");
    setApplyingPromo(true);
    try {
      const resp = await fetch(
        `${SUPABASE_URL}?slug=eq.promo-${encodeURIComponent(clean.toLowerCase())}&select=id,is_active,custom_data&limit=1`,
        { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } }
      );
      const rows = resp.ok ? await resp.json() : [];
      if (!rows || !rows[0] || !rows[0].is_active) {
        setAppliedPromo(null);
        setPromoError("Invalid or inactive referral code");
        return;
      }
      const cd = rows[0].custom_data || {};
      const maxUses = Number(cd.maxUses) || 0;
      const usedCount = Number(cd.usedCount) || (Array.isArray(cd.usages) ? cd.usages.length : 0);
      if (maxUses > 0 && usedCount >= maxUses) {
        setAppliedPromo(null);
        setPromoError("This referral code has reached its usage limit");
        return;
      }
      setAppliedPromo({
        id: rows[0].id,
        code: cd.code || clean,
        discountAmount: Number(cd.discountAmount) || 20,
        maxUses,
        usedCount,
        customData: cd
      });
    } catch {
      setPromoError("Could not verify code, try again");
    } finally {
      setApplyingPromo(false);
    }
  };

  const persistOrderToCloud = async (
    currentOrderId: string,
    cleanSlug: string,
    method: "whatsapp" | "upi",
    paymentStatus: string,
    extraData?: Record<string, unknown>
  ): Promise<boolean> => {
    const senderDisplay = customerName.trim() || formData.senderName || formData.directorName || "Customer";
    const receiverDisplay = formData.receiverName || formData.starName || formData.birthdayPersonName || "Recipient";
    const orderSlug = `order-${currentOrderId.toLowerCase()}`;

    const orderCustomData = buildOrderCustomData(
      currentOrderId,
      cleanSlug,
      method,
      paymentStatus,
      extraData
    );

    const orderPayload = {
      slug: orderSlug,
      template_id: template.id,
      sender_name: senderDisplay,
      receiver_name: receiverDisplay,
      is_active: false,
      custom_data: orderCustomData,
    };

    const mappedPhotos: Record<string, string> = {};
    for (let i = 0; i < 14; i++) {
      const key = `photo${i + 1}`;
      mappedPhotos[key] = uploadedPhotos[i]?.dataUrl || formData[key] || "";
    }

    const bouquetLinks = isBouquetTemplate
      ? getBouquetShareUrl(cleanSlug, receiverDisplay, senderDisplay)
      : null;

    const liveLinkPayload = {
      slug: cleanSlug,
      template_id: template.id,
      sender_name: senderDisplay,
      receiver_name: receiverDisplay,
      is_active: true,
      custom_data: {
        ...formData,
        ...mappedPhotos,
        orderId: currentOrderId,
        photos: uploadedPhotos,
        photo: uploadedPhotos[0]?.dataUrl || formData.photo || "",
        photo2: uploadedPhotos[1]?.dataUrl || formData.photo2 || "",
        photo3: uploadedPhotos[2]?.dataUrl || formData.photo3 || "",
        ...(bouquetLinks ? { bouquetUrl: bouquetLinks.githubPagesUrl, shareUrl: bouquetLinks.codwithabbyUrl } : {}),
      },
    };

    if (appliedPromo) {
      const prevUsages = Array.isArray(appliedPromo.customData.usages) ? appliedPromo.customData.usages : [];
      const nextCustom = {
        ...appliedPromo.customData,
        usedCount: (Number(appliedPromo.customData.usedCount) || prevUsages.length) + 1,
        usages: [
          ...prevUsages,
          {
            orderId: currentOrderId,
            customerName: senderDisplay,
            customerPhone: customerPhone.trim(),
            templateName: template.name,
            usedAt: new Date().toISOString()
          }
        ]
      };
      fetch(`${SUPABASE_URL}?id=eq.${appliedPromo.id}`, {
        method: "PATCH",
        headers: supabaseHeaders,
        body: JSON.stringify({ custom_data: nextCustom })
      }).catch(() => {});
    }

    let orderSaved = false;
    try {
      const orderResp = await fetch(SUPABASE_URL, {
        method: "POST",
        headers: supabaseHeaders,
        body: JSON.stringify(orderPayload),
      });

      if (orderResp.ok) {
        orderSaved = true;
      } else if (orderResp.status === 409) {
        // Order row already exists (e.g. user went back and updated) -> PATCH it
        const patchResp = await fetch(`${SUPABASE_URL}?slug=eq.${encodeURIComponent(orderSlug)}`, {
          method: "PATCH",
          headers: supabaseHeaders,
          body: JSON.stringify({
            sender_name: senderDisplay,
            receiver_name: receiverDisplay,
            custom_data: orderCustomData,
          }),
        });
        orderSaved = patchResp.ok;
      }
    } catch (err) {
      console.warn("Could not save order to Supabase cloud:", err);
    }

    // Also keep live link preview ready in Supabase (don't overwrite if already created)
    try {
      await fetch(SUPABASE_URL, {
        method: "POST",
        headers: supabaseHeaders,
        body: JSON.stringify(liveLinkPayload),
      });
    } catch (err) {
      console.warn("Could not save live preview link to Supabase cloud:", err);
    }

    try {
      const existing = JSON.parse(localStorage.getItem("codewithabby_placed_orders") || "[]");
      existing.unshift(orderPayload);
      localStorage.setItem("codewithabby_placed_orders", JSON.stringify(existing));
    } catch {}

    return orderSaved;
  };

  const validateFormFields = (requireContactForUpi: boolean) => {
    const newErrors: Record<string, string> = {};

    template.editableFields.forEach((field) => {
      if (field.required && !formData[field.key]?.trim()) {
        newErrors[field.key] = `${field.label} is required`;
      }
    });

    const cleanPhone = customerPhone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      newErrors.customerPhone = "Please enter a valid 10-digit phone / WhatsApp number";
    }

    // Email is optional so users never get stuck between Step 1 and UPI Checkout

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      formRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      return false;
    }

    setErrors({});
    return true;
  };

  const handleOrderViaWhatsApp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!validateFormFields(false) || isSavingOrder) return;

    const generatedOrderId = orderId || "ORD-" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(generatedOrderId);

    const senderDisplay = customerName.trim() || formData.senderName || formData.directorName || "Customer";
    const receiverDisplay = formData.receiverName || formData.starName || formData.birthdayPersonName || "Recipient";
    const cleanRec = (receiverDisplay || "surprise").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 10);
    const cleanSlug = generatedSlug || `${cleanRec || "surprise"}-${generatedOrderId.slice(-4).toLowerCase()}`;
    setGeneratedSlug(cleanSlug);

    setIsSavingOrder(true);
    await persistOrderToCloud(generatedOrderId, cleanSlug, "whatsapp", "pending_whatsapp");
    setIsSavingOrder(false);

    const bouquetLinks = isBouquetTemplate
      ? getBouquetShareUrl(cleanSlug, receiverDisplay, senderDisplay)
      : null;

    const messageLines = [
      `Hello Abby! I have placed a new template order on your website:`,
      ``,
      `Template: ${template.name}`,
      `Order ID: #${generatedOrderId}`,
      `Your Name: ${senderDisplay}`,
      `For Whom: ${receiverDisplay}`,
      ...(customerPhone.trim() ? [`Phone / WhatsApp: ${customerPhone.trim()}`] : []),
      ...(customerEmail.trim() ? [`Email: ${customerEmail.trim()}`] : []),
      ...(vipPack ? [`VIP Surprise Pack: Yes (+₹50)`] : []),
      ...(appliedPromo ? [`Referral Code: ${appliedPromo.code} (-${template.currency}${appliedPromo.discountAmount} OFF)`] : []),
      `Final Price: ${template.currency}${finalPrice}`,
      ...(uploadedPhotos.length > 0
        ? [`Photos: ${uploadedPhotos.length} photo(s) uploaded on the website`]
        : []),
      ...(bouquetLinks ? [``, `Bouquet Link: ${bouquetLinks.codwithabbyUrl}`] : []),
      ``,
      `All order details have been submitted to your Admin Panel.`,
      `Please confirm my order and send my personalized link!`,
    ];

    const whatsappUrl = `https://wa.me/917055859219?text=${encodeURIComponent(messageLines.join("\n"))}`;
    setPaymentMethod("whatsapp");
    setWhatsappNotifyUrl(whatsappUrl);
    setStep("submitted");
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleProceedToUpi = async () => {
    if (!validateFormFields(true) || isSavingOrder) return;

    const generatedOrderId = orderId || "ORD-" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(generatedOrderId);

    const receiverDisplay = formData.receiverName || formData.starName || formData.birthdayPersonName || "Recipient";
    const cleanRec = (receiverDisplay || "surprise").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 10);
    const cleanSlug = generatedSlug || `${cleanRec || "surprise"}-${generatedOrderId.slice(-4).toLowerCase()}`;
    setGeneratedSlug(cleanSlug);

    setIsSavingOrder(true);
    await persistOrderToCloud(generatedOrderId, cleanSlug, "upi", "awaiting_payment");
    setIsSavingOrder(false);
    setPaymentMethod("upi");
    setStep("upi_payment");
  };

  const handlePaymentScreenshotSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizeImageToBase64(file, 720, 1280, 0.65);
      setPaymentScreenshot({ name: file.name, dataUrl, size: file.size });
      if (errors.paymentScreenshot) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy.paymentScreenshot;
          return copy;
        });
      }
    } catch (err) {
      console.error("Failed to process screenshot:", err);
      setErrors({ paymentScreenshot: "Could not read image file. Please select a PNG/JPG screenshot." });
    }
    e.target.value = "";
  };

  const handleVerifyUpiPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedUtr = utrNumber.trim().replace(/\s+/g, "");
    if (!paymentScreenshot || !paymentScreenshot.dataUrl) {
      setErrors({
        paymentScreenshot: "Please upload a screenshot of your UPI payment",
      });
      return;
    }

    setErrors({});
    setIsVerifyingPayment(true);

    const currentOrderId = orderId || "ORD-" + Math.floor(100000 + Math.random() * 900000);
    const orderSlug = `order-${currentOrderId.toLowerCase()}`;
    const senderDisplay = customerName.trim() || formData.senderName || formData.directorName || "Customer";
    const receiverDisplay = formData.receiverName || formData.starName || formData.birthdayPersonName || "Recipient";
    const cleanRec = (receiverDisplay || "surprise").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 10);
    const cleanSlug = generatedSlug || `${cleanRec || "surprise"}-${currentOrderId.slice(-4).toLowerCase()}`;
    const submittedAt = new Date().toISOString();

    const paymentPhotoEntry: UploadedPhoto = {
      name: `UPI-Payment-${paymentScreenshot.name || "screenshot.jpg"}`,
      dataUrl: paymentScreenshot.dataUrl,
      size: paymentScreenshot.size,
    };
    const adminOrderPhotos = [...uploadedPhotos, paymentPhotoEntry];

    const paymentDetails = {
      is_payment_verification: true,
      amountPaid: `${template.currency}${finalPrice}`,
      utrNumber: cleanedUtr || "Screenshot Uploaded",
      paymentScreenshot: paymentScreenshot.dataUrl,
      paymentScreenshotName: paymentScreenshot.name,
      paymentStatus: "verification_submitted",
      submittedAt,
    };

    const fullOrderCustomData = buildOrderCustomData(
      currentOrderId,
      cleanSlug,
      "upi",
      "verification_submitted",
      paymentDetails,
      adminOrderPhotos
    );

    const paymentRecordPayload = {
      slug: `pay-${currentOrderId.toLowerCase()}`,
      template_id: template.id,
      sender_name: senderDisplay,
      receiver_name: receiverDisplay,
      is_active: false,
      custom_data: {
        is_payment_verification: true,
        orderId: currentOrderId,
        generatedSlug: cleanSlug,
        templateId: template.id,
        templateName: template.name,
        customerName: senderDisplay,
        customerPhone: customerPhone.trim(),
        customerWhatsapp: customerPhone.trim(),
        customerEmail: customerEmail.trim(),
        amountPaid: `${template.currency}${finalPrice}`,
        price: `${template.currency}${finalPrice}`,
        utrNumber: cleanedUtr || "Screenshot Uploaded",
        paymentScreenshot: paymentScreenshot.dataUrl,
        paymentScreenshotName: paymentScreenshot.name,
        paymentStatus: "verification_submitted",
        status: "pending",
        submittedAt,
      },
    };

    let syncedToCloud = false;
    try {
      // 1. Update order-ord-... with paymentScreenshot + adminOrderPhotos (shows inside Client Orders Photos & CRM)
      const patchResp = await fetch(`${SUPABASE_URL}?slug=eq.${encodeURIComponent(orderSlug)}`, {
        method: "PATCH",
        headers: supabaseHeaders,
        body: JSON.stringify({
          sender_name: senderDisplay,
          receiver_name: receiverDisplay,
          custom_data: fullOrderCustomData,
        }),
      });

      if (patchResp.ok) {
        const patchedRows = await patchResp.json();
        if (Array.isArray(patchedRows) && patchedRows.length > 0) {
          syncedToCloud = true;
        }
      }

      // 2. Fallback: insert order-ord-... if it didn't exist yet
      if (!syncedToCloud) {
        const postOrderResp = await fetch(SUPABASE_URL, {
          method: "POST",
          headers: supabaseHeaders,
          body: JSON.stringify({
            slug: orderSlug,
            template_id: template.id,
            sender_name: senderDisplay,
            receiver_name: receiverDisplay,
            is_active: false,
            custom_data: fullOrderCustomData,
          }),
        });
        syncedToCloud = postOrderResp.ok;
      }

      // 3. Also INSERT pay-ord-... so AB Admin Realtime INSERT listener + UPI Screenshots tab receives it instantly
      const payResp = await fetch(SUPABASE_URL, {
        method: "POST",
        headers: supabaseHeaders,
        body: JSON.stringify(paymentRecordPayload),
      });
      if (payResp.ok) {
        syncedToCloud = true;
      }
    } catch (err) {
      console.warn("Could not submit payment verification to cloud:", err);
    }

    if (!syncedToCloud) {
      setIsVerifyingPayment(false);
      setErrors({
        paymentScreenshot: "Network error saving your payment screenshot. Please try clicking Verify again.",
      });
      return;
    }

    try {
      const existing = JSON.parse(localStorage.getItem("codewithabby_placed_orders") || "[]");
      existing.unshift({
        slug: orderSlug,
        template_id: template.id,
        sender_name: senderDisplay,
        receiver_name: receiverDisplay,
        is_active: false,
        custom_data: fullOrderCustomData,
      });
      localStorage.setItem("codewithabby_placed_orders", JSON.stringify(existing));
    } catch {}

    const bouquetLinks = isBouquetTemplate
      ? getBouquetShareUrl(cleanSlug, receiverDisplay, senderDisplay)
      : null;

    const notifyLines = [
      `Hello Abby! I have completed the UPI payment for my template order:`,
      ``,
      `Order ID: #${currentOrderId}`,
      `Template: ${template.name}`,
      `Amount Paid: ${template.currency}${finalPrice}`,
      ...(cleanedUtr ? [`UPI Ref / UTR: ${cleanedUtr}`] : [`Payment Proof: Screenshot uploaded to Admin Panel`]),
      `Your Name: ${senderDisplay}`,
      `For Whom: ${receiverDisplay}`,
      `Phone: ${customerPhone.trim()}`,
      ...(customerEmail.trim() ? [`Email: ${customerEmail.trim()}`] : []),
      ...(uploadedPhotos.length > 0 ? [`Photos: ${uploadedPhotos.length} photo(s) uploaded`] : []),
      ...(bouquetLinks ? [`Bouquet Link: ${bouquetLinks.codwithabbyUrl}`] : []),
      ``,
      `Please verify my payment screenshot in AB Admin and send my personalized website link!`,
    ];

    const notifyUrl = `https://wa.me/917055859219?text=${encodeURIComponent(notifyLines.join("\n"))}`;
    setWhatsappNotifyUrl(notifyUrl);
    setIsVerifyingPayment(false);
    setStep("submitted");
    window.open(notifyUrl, "_blank", "noopener,noreferrer");
  };

  const handleResetAndClose = () => {
    setStep("form");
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

        {step === "form" ? (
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
              {isBouquetTemplate
                ? "Just enter your name, who this Moonlit Sakura bouquet is for, and your WhatsApp number."
                : "Customize everything below. Every field marked with * is editable and will be custom-built into your private website link!"}
            </p>

            {/* Editable Fields Section Callout */}
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2 text-xs text-neutral-300">
              <Sliders className="h-4 w-4 text-[#EE95BB] shrink-0" />
              <span>
                {isBouquetTemplate ? (
                  <>
                    <strong className="text-white">Quick Bouquet Order:</strong> Personalized with your name &amp; recipient&apos;s name on the Moonlit Sakura bouquet.
                  </>
                ) : (
                  <>
                    <strong className="text-white">All Editable Elements:</strong> Names, letters, dates, questions &amp; custom stats can be customized here.
                  </>
                )}
              </span>
            </div>

            {/* Form */}
            <form ref={formRef} onSubmit={handleOrderViaWhatsApp} className="mt-5 space-y-3.5 max-h-[60vh] overflow-y-auto pr-1">
              {/* Contact Inputs (Phone & Email for delivery) */}
              <div className="space-y-2.5 p-3 rounded-2xl bg-white/[0.02] border border-white/10">
                {!isBouquetTemplate && (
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
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-medium text-neutral-300 mb-1">
                      <Phone className="h-3 w-3 text-[#E44C1F]" />
                      <span>Phone / WhatsApp No.</span>
                      <span className="text-[#E44C1F]">*</span>
                    </label>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => {
                        setCustomerPhone(e.target.value);
                        if (errors.customerPhone) {
                          setErrors((prev) => {
                            const copy = { ...prev };
                            delete copy.customerPhone;
                            return copy;
                          });
                        }
                      }}
                      placeholder="e.g. +91 9876543210"
                      className={cn(
                        "w-full rounded-xl border bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#E44C1F]",
                        errors.customerPhone ? "border-red-500/60" : "border-white/10"
                      )}
                    />
                    {errors.customerPhone && (
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-red-400">
                        <AlertCircle className="h-3 w-3 shrink-0" />
                        <span>{errors.customerPhone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-medium text-neutral-300 mb-1">
                      <Mail className="h-3 w-3 text-[#E44C1F]" />
                      <span>Email Address</span>
                      <span className="text-[10px] text-neutral-500">(Optional)</span>
                    </label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => {
                        setCustomerEmail(e.target.value);
                        if (errors.customerEmail) {
                          setErrors((prev) => {
                            const copy = { ...prev };
                            delete copy.customerEmail;
                            return copy;
                          });
                        }
                      }}
                      placeholder="e.g. name@gmail.com"
                      className={cn(
                        "w-full rounded-xl border bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#E44C1F]",
                        errors.customerEmail ? "border-red-500/60" : "border-white/10"
                      )}
                    />
                    {errors.customerEmail && (
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-red-400">
                        <AlertCircle className="h-3 w-3 shrink-0" />
                        <span>{errors.customerEmail}</span>
                      </p>
                    )}
                  </div>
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

              <div className="pt-2">
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => {
                    if (validateFormFields(false)) {
                      setStep("checkout");
                    }
                  }}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#E44C1F] px-4 py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#eb5a2f] transition cursor-pointer disabled:opacity-50"
                >
                  <span>Continue to Offers & Checkout →</span>
                </button>
              </div>
            </form>
          </div>
        ) : step === "checkout" ? (
          /* Step 2: Clean Offers, VIP Pack & Checkout */
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep("form")}
                className="inline-flex items-center gap-1 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to customize</span>
              </button>
              <span className="text-[11px] font-semibold text-neutral-400 bg-white/[0.05] px-2.5 py-0.5 rounded-full border border-white/10">
                Step 2 of 2 • Checkout
              </span>
            </div>

            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Review Offers & Complete Order
              </h3>
              <p className="mt-1 text-xs text-neutral-400">
                Optional VIP upgrades, referral discount & payment method.
              </p>
            </div>

            <div className="space-y-3.5 max-h-[60vh] overflow-y-auto pr-1">
              {/* VIP Pack Bundle Upsell (+₹50) */}
              <div
                onClick={() => setVipPack((v) => !v)}
                className={cn(
                  "cursor-pointer rounded-2xl border p-3.5 transition-all flex items-start justify-between gap-3",
                  vipPack
                    ? "border-amber-400/60 bg-amber-500/10"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25"
                )}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-amber-300">💎 VIP Surprise Pack</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300">
                      +₹50
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-300 leading-relaxed">
                    Includes Custom Background Music + Midnight 12 AM Countdown Unlock + Printable Heart QR Card.
                  </p>
                </div>
                <div
                  className={cn(
                    "w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5",
                    vipPack ? "bg-amber-400 border-amber-400 text-black" : "border-white/30"
                  )}
                >
                  {vipPack && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>

              {/* Referral / Promo Code Input */}
              <div className="rounded-xl bg-white/[0.02] px-3.5 py-2.5 border border-white/[0.08] space-y-1.5">
                <label className="block text-[11px] font-medium text-neutral-300">
                  Have a Referral / Promo Code? <span className="text-neutral-500">(Optional)</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={referralCode}
                    onChange={(e) => {
                      setReferralCode(e.target.value.toUpperCase());
                      if (promoError) setPromoError("");
                    }}
                    placeholder="e.g. NAUMAN20"
                    className="flex-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-mono uppercase text-white placeholder-neutral-500 outline-none focus:border-[#E44C1F]"
                  />
                  {appliedPromo ? (
                    <button
                      type="button"
                      onClick={() => {
                        setAppliedPromo(null);
                        setReferralCode("");
                      }}
                      className="px-3 py-1.5 rounded-lg bg-red-500/20 text-red-300 text-xs font-semibold cursor-pointer"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={applyingPromo}
                      onClick={handleApplyPromo}
                      className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                    >
                      {applyingPromo ? "..." : "Apply"}
                    </button>
                  )}
                </div>
                {appliedPromo && (
                  <p className="text-[11px] text-emerald-400 font-medium">
                    ✓ Code {appliedPromo.code} applied! You save {template.currency}{appliedPromo.discountAmount}
                  </p>
                )}
                {promoError && (
                  <p className="text-[11px] text-red-400">{promoError}</p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="flex items-center justify-between rounded-xl bg-white/[0.03] px-4 py-2.5 border border-white/[0.08]">
                <div>
                  <span className="text-xs text-neutral-400 block">Total price with customization</span>
                  <span className="text-lg font-bold tabular-nums text-white">
                    {template.currency}{finalPrice}
                    <span className="ml-2 text-xs text-neutral-500 tabular-nums line-through">
                      {template.currency}{template.originalPrice}
                    </span>
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-mono text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20 block">
                    {Math.round(((template.originalPrice - template.price) / template.originalPrice) * 100)}% off • Direct UPI
                  </span>
                  <span className="text-[10px] text-neutral-400 mt-0.5 block">
                    {template.ordersCount.toLocaleString()}+ customized
                  </span>
                </div>
              </div>

              {Object.keys(errors).length > 0 && (
                <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
                  <span>{Object.values(errors)[0]}</span>
                </div>
              )}

              {/* Two Order Options: WhatsApp & Direct UPI */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={isUploading || isSavingOrder}
                  onClick={() => handleOrderViaWhatsApp()}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/[0.12] transition-colors duration-150 cursor-pointer disabled:opacity-50"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span>{isSavingOrder ? "Saving Order..." : `Order via WhatsApp • ${template.currency}${finalPrice}`}</span>
                </button>

                <button
                  type="button"
                  disabled={isUploading || isSavingOrder}
                  onClick={handleProceedToUpi}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#E44C1F] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#eb5a2f] transition-colors duration-150 cursor-pointer disabled:opacity-50"
                >
                  <QrCode className="h-4 w-4" />
                  <span>{isSavingOrder ? "Saving Order..." : `Order via UPI • ${template.currency}${finalPrice}`}</span>
                </button>
              </div>

              <p className="text-center text-[11px] text-neutral-400 leading-relaxed pb-1">
                Pay via Paytm / GPay / PhonePe QR or place your order directly on WhatsApp.
              </p>
            </div>
          </div>
        ) : step === "upi_payment" ? (
          /* UPI QR Payment & Verification Step */
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStep("form")}
                className="inline-flex items-center gap-1 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to details</span>
              </button>
              <span className="text-neutral-600">•</span>
              <span className="text-xs font-mono text-amber-400">Order #{orderId}</span>
            </div>

            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Scan Paytm QR & Verify Payment
              </h3>
              <p className="mt-1 text-xs text-neutral-400">
                Scan with Paytm, Google Pay, PhonePe, or any UPI app to pay{" "}
                <strong className="text-white">{template.currency}{finalPrice}</strong>, then upload your payment screenshot below.
              </p>
            </div>

            <form onSubmit={handleVerifyUpiPayment} className="space-y-4 max-h-[62vh] overflow-y-auto pr-1">
              {/* Paytm QR Code Card */}
              <div className="flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.03] p-4">
                <div className="bg-white p-2.5 rounded-xl shrink-0 shadow-lg">
                  <img
                    src="/images/paytm-qr.jpg"
                    alt="Paytm UPI QR Code"
                    className="h-44 w-44 object-contain"
                  />
                </div>
                <div className="space-y-2 text-center sm:text-left">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00BAF2]/15 border border-[#00BAF2]/30 px-2.5 py-0.5 text-[11px] font-semibold text-[#38bdf8]">
                    <QrCode className="h-3 w-3" />
                    Paytm / All UPI Apps Accepted
                  </span>
                  <p className="text-2xl font-bold text-white tabular-nums">
                    {template.currency}{finalPrice}
                  </p>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Template: <strong className="text-neutral-200">{template.name}</strong>
                  </p>
                  <div className="rounded-lg bg-black/40 border border-white/10 px-2.5 py-1.5 text-[11px] text-neutral-300 space-y-0.5">
                    <p>Send link to: <strong className="text-white">{customerPhone}</strong></p>
                    {customerEmail && <p>Email: <strong className="text-white">{customerEmail}</strong></p>}
                  </div>
                </div>
              </div>

              {/* Payment Verification Inputs */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>Payment Verification System</span>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-200 mb-1">
                    UPI Reference / UTR Number <span className="text-neutral-500">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={utrNumber}
                    onChange={(e) => {
                      setUtrNumber(e.target.value);
                      if (errors.utrNumber) {
                        setErrors((prev) => {
                          const copy = { ...prev };
                          delete copy.utrNumber;
                          return copy;
                        });
                      }
                    }}
                    placeholder="e.g. 432198765432"
                    className={cn(
                      "w-full rounded-xl border bg-white/[0.04] px-3.5 py-2.5 text-xs font-mono text-white placeholder-neutral-500 outline-none focus:border-[#E44C1F]",
                      errors.utrNumber ? "border-red-500/60" : "border-white/10"
                    )}
                  />
                  {errors.utrNumber && (
                    <p className="mt-1 flex items-center gap-1 text-[11px] text-red-400">
                      <AlertCircle className="h-3 w-3 shrink-0" />
                      <span>{errors.utrNumber}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Payment Screenshot <span className="text-[#E44C1F]">*</span>
                  </label>
                  {!paymentScreenshot ? (
                    <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-white/[0.03] px-4 py-3 text-xs text-neutral-300 cursor-pointer hover:bg-white/[0.06] hover:border-[#E44C1F]/60 transition-all">
                      <UploadCloud className="h-4 w-4 text-[#E44C1F]" />
                      <span>Upload payment screenshot</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePaymentScreenshotSelect}
                        className="hidden"
                      />
                    </label>
                  ) : (
                    <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">
                      <span className="truncate max-w-[240px]">✓ {paymentScreenshot.name}</span>
                      <button
                        type="button"
                        onClick={() => setPaymentScreenshot(null)}
                        className="text-neutral-400 hover:text-red-400 ml-2 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                  {errors.paymentScreenshot && (
                    <p className="mt-1 flex items-center gap-1 text-[11px] text-red-400">
                      <AlertCircle className="h-3 w-3 shrink-0" />
                      <span>{errors.paymentScreenshot}</span>
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isVerifyingPayment}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-500 transition-colors duration-150 cursor-pointer disabled:opacity-50"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>{isVerifyingPayment ? "Verifying Payment..." : "Verify Payment & Notify Abby"}</span>
              </button>
            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="py-6 text-center space-y-4 animate-fadeIn">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
            </div>

            <h3 className="font-display text-2xl font-bold text-white">
              {paymentMethod === "upi" ? "Payment Verification Submitted!" : "Order Received!"}
            </h3>

            <p className="text-xs sm:text-sm text-neutral-300 max-w-sm mx-auto leading-relaxed">
              {paymentMethod === "upi"
                ? "Your UPI payment details and customization have been saved. Abby has been notified and will send your website link to your phone number and email shortly."
                : template.customizationFields?.photoChange && uploadedPhotos.length > 0
                ? `Your order brief and ${uploadedPhotos.length} photo(s) have been submitted directly to Abby's platform.`
                : "Your order customization details have been submitted directly to Abby's platform."}
            </p>

            <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 text-left text-xs text-neutral-400 space-y-1.5 max-w-sm mx-auto">
              <p>• <strong>Order ID:</strong> <span className="font-mono text-amber-400 font-bold">#{orderId}</span></p>
              <p>• <strong>Template:</strong> {template.name}</p>
              {paymentMethod === "upi" && utrNumber && (
                <p>• <strong>UTR / Ref No:</strong> <span className="font-mono text-emerald-400">{utrNumber}</span></p>
              )}
              {customerPhone && <p>• <strong>Phone:</strong> {customerPhone}</p>}
              {customerEmail && <p>• <strong>Email:</strong> {customerEmail}</p>}
              {template.customizationFields?.photoChange && (
                <p>• <strong>Photos Uploaded:</strong> <span className="text-emerald-400 font-semibold">{uploadedPhotos.length} photo(s) saved</span></p>
              )}
              <p>• <strong>Total Price:</strong> {template.currency}{finalPrice}</p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
              {whatsappNotifyUrl && (
                <a
                  href={whatsappNotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500 transition-all"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{paymentMethod === "upi" ? "Send Payment Confirmation to Abby" : "Open WhatsApp"}</span>
                </a>
              )}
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
