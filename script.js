/* =====================================================================
   إعدادات مكتب الأستاذ محمد عادل المحامي (يمكن تعديلها بسهولة من هنا فقط)
   ===================================================================== */
const OFFICE_CONFIG = {
  officeName: "مكتب الأستاذ/ محمد عادل المحامي للاستشارات القانونية وأعمال المحاماة",
  lawyerName: "الأستاذ محمد عادل",
  barDegree: "محامٍ بالاستئناف",
  whatsappNumber: "201097682800",
  displayPhone: "+20 109 768 2800",
  localPhone: "0109 768 2800",
  telUrl: "tel:+201097682800",
  experienceYears: "+15",
  address: "التجمع الأول، القاهرة الجديدة — خدمة عملاء مصر والإمارات والخليج",
  workingHours: "السبت – الخميس | صباحاً ومساءً بموعد مسبق (توقيت القاهرة والإمارات)",
  // ضع الرابط المباشر لصفحة فيسبوك هنا عند توفره لتفعيل الروابط القابلة للضغط تلقائياً
  facebookUrl: "",
  followersCount: "+1,600",
  defaultWhatsappMessage:
    "السلام عليكم، أرغب في حجز استشارة قانونية لدى مكتب الأستاذ محمد عادل المحامي بالاستئناف."
};

/* محتوى المقالات القانونية (جاهزة للنشر أيضاً كبوستات على فيسبوك!) */
const ARTICLES = {
  contracts: {
    tag: "عقود ومعاملات",
    title: "5 بنود حاسمة يجب مراجعتها قبل توقيع أي عقد بيع أو شراكة",
    shareSummary:
      "قبل توقيع أي عقد بيع أو شراكة، تأكد من مراجعة هذه البنود الخمسة: بيانات الأطراف وصفتهم، موضوع العقد، آلية السداد والضمانات، الشرط الجزائي، وطريقة فض النزاعات.\n\nمكتب الأستاذ محمد عادل المحامي بالاستئناف (مصر · الإمارات · الخليج): +201097682800\nhttps://mohamedadel3838-png.github.io/mohamed-adel-law/",
    html: `
      <p>أغلب النزاعات القضائية المكلفة تبدأ من عقد جرى توقيعه بسرعة وبحسن نية دون مراجعة قانونية. فالعقد ليس مجرد ورقة إجرائية، بل هو القانون الذي يحكم العلاقة بين الطرفين.</p>
      <h3>1. تحديد صفة الأطراف ومحل العقد بدقة</h3>
      <p>تأكد من مطابقة البيانات الرسمية والبطاقات الشخصية أو السجل التجاري، وتوصيف الشيء المبيع أو نطاق الشراكة أو الخدمة بصورة لا تقبل اللبس.</p>
      <h3>2. جدول السداد وإثبات الوفاء</h3>
      <p>اربط كل دفعة بمستند رسمي أو إيصال معتمد أو تحويل بنكي واضح السبب، وتجنب الصياغات الفضفاضة في مواعيد الاستحقاق.</p>
      <h3>3. الشرط الجزائي والتعويض</h3>
      <p>وجود شرط جزائي متوازن يردع الإخلال بالالتزامات ويوفر وقت التقاضي في إثبات حجم الضرر عند نشوب نزاع.</p>
      <h3>4. شروط الفسخ والتخارج</h3>
      <p>يجب أن يوضح العقد متى يحق لأي طرف إنهاؤه، وكيفية تصفية الحقوق المالية وتسليم المستندات أو الأصول.</p>
      <h3>5. المحكمة المختصة أو التحكيم</h3>
      <p>تحديد الاختصاص القضائي بوضوح يمنع استنزاف الوقت في دفوع شكلية قبل البدء في بحث أصل الحق.</p>
    `
  },
  "civil-vs-criminal": {
    tag: "إجراءات قضائية",
    title: "الفرق العملي بين القضايا المدنية والجنائية وأول خطوة صحيحة",
    shareSummary:
      "هل نزاعك يُصنف كقضية مدنية أم جنائية؟ معرفة التكييف القانوني الصحيح من أول يوم توفر عليك وقتاً ومخاطر كبيرة.\n\nمكتب الأستاذ محمد عادل المحامي بالاستئناف — جنائي · مدني · شركات | +201097682800\nhttps://mohamedadel3838-png.github.io/mohamed-adel-law/",
    html: `
      <p>عند التعرض لمشكلة قانونية، أول سؤال يواجه صاحب الحق هو: هل أحرر محضراً أم أرفع دعوى مدنية؟ التكييف القانوني الصحيح يحدد مسار القضية بالكامل.</p>
      <h3>القضايا الجنائية</h3>
      <p>تتعلق بالأفعال التي يُجرمها القانون وتبدأ عادة بمحضر شرطة أو بلاغ للنيابة العامة، وقد يترتب عليها عقوبات جنائية إلى جانب حق التعويض المدني.</p>
      <h3>القضايا المدنية</h3>
      <p>تدور حول النزاعات المالية والتعاقدية والملكية والتعويضات بين الأفراد أو الشركات، والهدف منها إثبات حق أو تنفيذ التزام أو إلزام الطرف الآخر بتعويض.</p>
      <h3>لماذا تفرق البداية كثيراً؟</h3>
      <ul>
        <li>اختيار مسار خاطئ قد يؤدي إلى حفظ المحضر أو رفض الدعوى شكلاً.</li>
        <li>أقوالك الأولى في المحضر أو الإنذار الرسمي تبني عليها بقية مراحل النزاع.</li>
        <li>تجهيز المستندات الصحيحة مبكراً يقوي موقفك سواء في التسوية الودية أو أمام المحكمة.</li>
      </ul>
    `
  },
  companies: {
    tag: "شركات وأعمال",
    title: "كيف تؤسس شركتك على أساس قانوني يحمي حصتك من الخلافات؟",
    shareSummary:
      "نجاح أي شركة لا يعتمد على الفكرة والمبيعات فقط، بل على أساس قانوني سليم يحمي الشركاء والمستثمرين في مصر والخليج.\n\nمكتب الأستاذ محمد عادل المحامي بالاستئناف: +201097682800\nhttps://mohamedadel3838-png.github.io/mohamed-adel-law/",
    html: `
      <p>تبدأ كثير من المشاريع بحماس وثقة عالية بين الشركاء، ثم تتوقف لاحقاً بسبب غياب تنظيم قانوني واضح للإدارة والأرباح والتخارج.</p>
      <h3>1. اختيار الشكل القانوني الأنسب</h3>
      <p>يختلف تأسيس شركة الشخص الواحد عن ذات المسؤولية المحدودة أو المساهمة أو التضامن، ولكل شكل التزاماته الضريبية وحدود مسؤولية الشركاء.</p>
      <h3>2. صياغة صلاحيات الإدارة والتوقيع</h3>
      <p>حدد بوضوح من له حق التوقيع على العقود والشيكات والقرارات المصيرية، وما هي القرارات التي تتطلب موافقة جميع الشركاء.</p>
      <h3>3. آلية توزيع الأرباح وتقييم الحصص</h3>
      <p>وضع قاعدة صريحة لحساب المصروفات والأرباح وتقييم حصة الشريك عند الرغبة في الانسحاب يحمي استمرارية النشاط التجاري.</p>
      <h3>4. مراجعة دورية للعقود التجارية</h3>
      <p>وجود مستشار قانوني يراجع عقود الموردين والعملاء والعمال يمنع تراكم التزامات غير محسوبة تضر بالشركة مستقبلاً.</p>
    `
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initConfigBindings();
  initHeaderAndMenu();
  initScrollReveal();
  initServiceFilters();
  initConsultationForm();
  initArticleModal();
  initFaqAccordion();
});

function buildWhatsAppUrl(message) {
  const num = OFFICE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}

function initConfigBindings() {
  document.querySelectorAll("[data-config-text]").forEach((el) => {
    const key = el.getAttribute("data-config-text");
    if (OFFICE_CONFIG[key]) {
      el.textContent = OFFICE_CONFIG[key];
    }
  });

  document.querySelectorAll("[data-whatsapp-default]").forEach((link) => {
    link.href = buildWhatsAppUrl(OFFICE_CONFIG.defaultWhatsappMessage);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  document.querySelectorAll("[data-phone-link]").forEach((link) => {
    link.href = OFFICE_CONFIG.telUrl;
  });

  // تفعيل روابط فيسبوك فقط عند إدخال رابط الصفحة الرسمي الفعلي
  const cleanFb = (OFFICE_CONFIG.facebookUrl || "").trim();
  const hasRealFb =
    cleanFb.startsWith("https://") &&
    cleanFb !== "https://www.facebook.com/" &&
    cleanFb !== "https://facebook.com/";

  if (hasRealFb) {
    document.querySelectorAll("[data-fb-slot]").forEach((el) => {
      if (el.tagName === "A") {
        el.href = cleanFb;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      } else {
        const a = document.createElement("a");
        a.href = cleanFb;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = el.className;
        a.innerHTML = el.innerHTML;
        el.replaceWith(a);
      }
    });
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initHeaderAndMenu() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 24);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if (toggle && mobileMenu) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }
}

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

function initServiceFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".service-card");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      cards.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        const match = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // تحديد التخصص أو دولة الخليج تلقائياً داخل نموذج الحجز
  document.querySelectorAll("[data-select-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const serviceName = btn.getAttribute("data-select-service");
      const presetCountry = btn.getAttribute("data-select-country");
      const select = document.getElementById("case-type");
      const countrySelect = document.getElementById("client-country");
      const bookingSection = document.getElementById("booking");
      const form = document.getElementById("consultation-form");
      const result = document.getElementById("consult-result");

      if (select && serviceName) {
        select.value = serviceName;
      }
      if (countrySelect && presetCountry) {
        countrySelect.value = presetCountry;
      }
      if (form && result) {
        form.hidden = false;
        result.hidden = true;
      }
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      setTimeout(() => {
        document.getElementById("client-name")?.focus({ preventScroll: true });
      }, 500);
    });
  });
}

function formatConsultationMessage() {
  const name = document.getElementById("client-name").value.trim();
  const phone = document.getElementById("client-phone").value.trim();
  const country = document.getElementById("client-country")?.value || "مصر";
  const service = document.getElementById("case-type").value;
  const role = document.getElementById("client-role").value;
  const method =
    document.querySelector('input[name="method"]:checked')?.value || "استشارة عبر واتساب / فيديو";
  const summary = document.getElementById("case-summary").value.trim();

  const lines = [
    `السلام عليكم، أرغب في حجز استشارة قانونية لدى ${OFFICE_CONFIG.lawyerName} (${OFFICE_CONFIG.barDegree}).`,
    "",
    `الاسم: ${name}`,
    `رقم التواصل / واتساب: ${phone}`,
    `الدولة / الإقامة: ${country}`,
    `الصفة: ${role}`,
    `نوع القضية / الخدمة: ${service}`,
    `طريقة الاستشارة المفضلة: ${method}`
  ];

  if (summary) {
    lines.push(`ملخص مختصر: ${summary}`);
  }
  lines.push("", "برجاء إفادتي بأقرب موعد متاح، وشكراً.");

  return { name, phone, message: lines.join("\n") };
}

function copyText(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => showToast(successMsg))
      .catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast(successMsg);
  } catch {
    showToast("يرجى تحديد النص ونسخه يدوياً.");
  }
  document.body.removeChild(ta);
}

function initConsultationForm() {
  const form = document.getElementById("consultation-form");
  const errorEl = document.getElementById("form-error");
  const copyBtn = document.getElementById("copy-request-btn");
  const resultEl = document.getElementById("consult-result");
  const previewEl = document.getElementById("result-preview");
  const waLink = document.getElementById("result-whatsapp-link");
  const resultCopyBtn = document.getElementById("result-copy-btn");
  const resetBtn = document.getElementById("result-reset-btn");

  if (!form) return;

  let lastMessage = "";

  const validate = () => {
    const data = formatConsultationMessage();
    if (!data.name) {
      errorEl.textContent = "يرجى إدخال الاسم الكامل أولاً.";
      errorEl.hidden = false;
      return null;
    }
    const cleanPhone = data.phone.replace(/[^\d+]/g, "");
    if (cleanPhone.length < 8) {
      errorEl.textContent = "يرجى إدخال رقم هاتف أو واتساب صحيح مع رمز الدولة إن كنت خارج مصر.";
      errorEl.hidden = false;
      return null;
    }
    errorEl.hidden = true;
    return data;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = validate();
    if (!data) return;

    lastMessage = data.message;
    previewEl.textContent = lastMessage;
    waLink.href = buildWhatsAppUrl(lastMessage);
    form.hidden = true;
    resultEl.hidden = false;
    showToast("تم تجهيز طلب الاستشارة — اضغط لفتح واتساب أو النسخ.");
  });

  copyBtn?.addEventListener("click", () => {
    const data = validate();
    if (!data) return;
    lastMessage = data.message;
    copyText(lastMessage, "تم نسخ نص الطلب — يمكنك إرساله عبر ماسنجر أو واتساب.");
  });

  resultCopyBtn?.addEventListener("click", () => {
    if (lastMessage) {
      copyText(lastMessage, "تم نسخ نص الرسالة بنجاح.");
    }
  });

  resetBtn?.addEventListener("click", () => {
    resultEl.hidden = true;
    form.hidden = false;
  });
}

function initArticleModal() {
  const modal = document.getElementById("article-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const tagEl = document.getElementById("modal-article-tag");
  const titleEl = document.getElementById("modal-article-title");
  const contentEl = document.getElementById("modal-article-content");
  const consultBtn = document.getElementById("modal-consult-btn");
  const shareBtn = document.getElementById("modal-share-btn");

  if (!modal) return;
  let currentKey = null;

  const openModal = (key) => {
    const article = ARTICLES[key];
    if (!article) return;
    currentKey = key;
    tagEl.textContent = article.tag;
    titleEl.textContent = article.title;
    contentEl.innerHTML = article.html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-article]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-article")));
  });

  closeBtn?.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  consultBtn?.addEventListener("click", () => {
    closeModal();
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  });

  shareBtn?.addEventListener("click", () => {
    const article = currentKey ? ARTICLES[currentKey] : null;
    if (article) {
      copyText(
        article.shareSummary,
        "تم نسخ ملخص المقال مع رابط الموقع — جاهز للنشر على فيسبوك!"
      );
    }
  });
}

function initFaqAccordion() {
  const buttons = document.querySelectorAll(".faq-question");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const answer = btn.nextElementSibling;
      buttons.forEach((other) => {
        if (other !== btn) {
          other.setAttribute("aria-expanded", "false");
          if (other.nextElementSibling) other.nextElementSibling.hidden = true;
        }
      });
      btn.setAttribute("aria-expanded", String(!expanded));
      if (answer) answer.hidden = expanded;
    });
  });
}
