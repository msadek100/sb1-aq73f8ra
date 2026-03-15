// src/utils/googleFormSubmission.ts

export type GoogleFormFieldMappings = {
  name: string;
  phone: string;
  email: string;
  petType: string;
  location: string;
  extraNumeric?: string; // اختياري
};

export interface GoogleFormConfig {
  formId: string;
  action: string;
  fieldMappings: GoogleFormFieldMappings;
  hidden?: Record<string, string>;
  submissionMode?: "fetch" | "iframe" | "fallback"; // ✅ تحكم بطريقة الإرسال
  fetchTimeoutMs?: number; // للـ fallback
}

/** قيمك الفعلية */
export const GOOGLE_FORM_CONFIG: GoogleFormConfig = {
  formId: "1FAIpQLSfe_ryF6JZ9bitrlU2WvQ8MCfyflAknB7cTG4FuDE5w-4w-5g",
  action:
    "https://docs.google.com/forms/d/e/1FAIpQLSfe_ryF6JZ9bitrlU2WvQ8MCfyflAknB7cTG4FuDE5w-4w-5g/formResponse",
  fieldMappings: {
    name:        "entry.218162214",
    phone:       "entry.1642755844",
    email:       "entry.1685745846",
    petType:     "entry.1256643309",
    location:    "entry.16762704",
    extraNumeric:"entry.1064442403",
  },
  hidden: {
    fvv: "1",
    draftResponse: "[]",
    pageHistory: "0",
  },
  submissionMode: "fallback", // ✅ جرّب Fetch أولاً، لو فشل استخدم IFRAME
  fetchTimeoutMs: 1500,
} as const;

const ensureConfig = (config?: GoogleFormConfig) => config ?? GOOGLE_FORM_CONFIG;

export function debugFormSubmission(
  context: string,
  opts: { payload?: URLSearchParams; formData?: any; config?: GoogleFormConfig } = {}
) {
  const cfg = ensureConfig(opts.config);
  console.debug(
    "[GoogleForm] %s | formId=%s | action=%s | mode=%s",
    context,
    cfg.formId,
    cfg.action,
    cfg.submissionMode ?? "fetch"
  );
  if (opts.formData) console.debug("[GoogleForm] data:", opts.formData);
  if (opts.payload)  console.debug("[GoogleForm] payload:", opts.payload.toString());
}

function toURLSearchParams(data: Record<string, unknown>, config?: GoogleFormConfig) {
  const cfg = ensureConfig(config);
  const params = new URLSearchParams();
  Object.entries(data).forEach(([k, v]) => {
    const entry = (cfg.fieldMappings as Record<string, string | undefined>)[k];
    if (entry && v !== undefined && v !== null) params.append(entry, String(v));
  });
  if (cfg.hidden) Object.entries(cfg.hidden).forEach(([k, v]) => params.append(k, v));
  return params;
}

export function validateFormData(data: Record<string, unknown>) {
  const required: (keyof GoogleFormFieldMappings)[] = ["name", "phone", "email"];
  const missing = required.filter((k) => !(data[k] as string)?.toString().trim());
  if (missing.length) throw new Error("Missing required fields: " + missing.join(", "));
  return true;
}

export async function submitToGoogleFormFetch(payload: URLSearchParams, config?: GoogleFormConfig) {
  const cfg = ensureConfig(config);
  await fetch(cfg.action, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: payload.toString(),
    mode: "no-cors",
  });
  return true;
}

export function submitToGoogleForm(payload: URLSearchParams, config?: GoogleFormConfig) {
  const cfg = ensureConfig(config);
  return new Promise<void>((resolve) => {
    const iframeName = "hidden_iframe_" + cfg.formId;
    let iframe = document.querySelector<HTMLIFrameElement>(`iframe[name="${iframeName}"]`);
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.name = iframeName;
      iframe.style.display = "none";
      document.body.appendChild(iframe);
    }
    const form = document.createElement("form");
    form.action = cfg.action;
    form.method = "POST";
    form.target = iframeName;

    payload.forEach((val, key) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = val;
      form.appendChild(input);
    });

    form.style.display = "none";
    document.body.appendChild(form);
    form.submit();
    setTimeout(() => {
      form.remove();
      resolve();
    }, 600);
  });
}

// ⏱️ أداة مهلة بسيطة
function withTimeout<T>(p: Promise<T>, ms: number) {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("fetch-timeout")), ms);
    p.then((v) => { clearTimeout(t); resolve(v); }, (e) => { clearTimeout(t); reject(e); });
  });
}

/** الدالة الوحيدة اللي يناديها الـ component */
export async function submitFormData(formData: Record<string, unknown>, config?: GoogleFormConfig) {
  const cfg = ensureConfig(config);
  validateFormData(formData);

  const payload = toURLSearchParams(formData, cfg);
  debugFormSubmission("before-submit", { payload, formData, config: cfg });

  const mode = cfg.submissionMode ?? "fetch";

  if (mode === "fetch") {
    await submitToGoogleFormFetch(payload, cfg);
  } else if (mode === "iframe") {
    await submitToGoogleForm(payload, cfg);
  } else {
    // fallback: جرّب Fetch، لو فشل/انتهت المهلة -> IFRAME
    try {
      await withTimeout(submitToGoogleFormFetch(payload, cfg), cfg.fetchTimeoutMs ?? 1500);
    } catch {
      await submitToGoogleForm(payload, cfg);
    }
  }

  debugFormSubmission("after-submit", { config: cfg });
  
  // Track successful form submission with Google Analytics
  if (typeof gtag !== 'undefined') {
    gtag('event', 'generate_lead', {
      event_category: 'lead_generation',
      event_label: 'contact_form',
      value: 1,
      custom_parameter_1: 'aleef_lead_conversion'
    });
  }
}