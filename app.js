"use strict";

(function () {
  var STORAGE_KEY = "mr_checklist_v1";
  var trNumber = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });
  var activeTab = "restoran";

  function formatTL(val) {
    return trNumber.format(Math.round(val)) + " ₺";
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function setText(id, text) {
    var el = byId(id);
    if (el) {
      el.textContent = text;
    }
  }

  function calcRestoran() {
    var missed = Number(byId("rest-missed").value);
    var conv = Number(byId("rest-conv").value);
    var noshow = Number(byId("rest-noshow").value);
    var ticket = Number(byId("rest-ticket").value);

    setText("rest-missed-val", missed + " çağrı / hafta");
    setText("rest-conv-val", "%" + conv);
    setText("rest-noshow-val", noshow + " masa / hafta");
    setText("rest-ticket-val", formatTL(ticket));

    var weeklyMissedTables = missed * (conv / 100);
    var monthlyMissedLoss = Math.round(weeklyMissedTables * ticket * 4.33);
    var monthlyNoshowLoss = Math.round(noshow * ticket * 4.33);
    var yearlyTotalLoss = Math.round((weeklyMissedTables + noshow) * ticket * 52);
    var yearlyRecoverable = Math.round(yearlyTotalLoss * 0.75);

    setText("rest-out-missed", formatTL(monthlyMissedLoss));
    setText("rest-out-noshow", formatTL(monthlyNoshowLoss));
    setText("rest-out-yearly", formatTL(yearlyTotalLoss));
    setText("rest-out-gain", formatTL(yearlyRecoverable));

    return {
      title: "Restoran & Kafe Kayıp Ciro Özeti",
      lines: [
        "Haftalık cevapsız çağrı: " + missed + " (%" + conv + " dönüşüm)",
        "Haftalık gelmeyen (no-show) masa: " + noshow,
        "Ortalama masa hesabı: " + formatTL(ticket),
        "Aylık cevapsız çağrı kaybı: " + formatTL(monthlyMissedLoss),
        "Aylık no-show boş masa kaybı: " + formatTL(monthlyNoshowLoss),
        "Yıllık toplam görünmeyen ciro kaybı: " + formatTL(yearlyTotalLoss),
        "İhtiyatlı geri kazanım tahmini (%75): " + formatTL(yearlyRecoverable) + " / yıl"
      ]
    };
  }

  function calcSalon() {
    var noshow = Number(byId("salon-noshow").value);
    var ticket = Number(byId("salon-ticket").value);
    var monthlyCount = Number(byId("salon-monthly").value);
    var comm = Number(byId("salon-comm").value);

    setText("salon-noshow-val", noshow + " randevu / hafta");
    setText("salon-ticket-val", formatTL(ticket));
    setText("salon-monthly-val", monthlyCount + " randevu / ay");
    setText("salon-comm-val", "%" + comm);

    var monthlyEmptyLoss = Math.round(noshow * ticket * 4.33);
    var monthlyCommission = Math.round(monthlyCount * ticket * (comm / 100));
    var yearlyTotalLeak = (monthlyEmptyLoss + monthlyCommission) * 12;
    var yearlyProtected = Math.round((monthlyEmptyLoss * 0.7 + monthlyCommission) * 12);

    setText("salon-out-empty", formatTL(monthlyEmptyLoss));
    setText("salon-out-comm", formatTL(monthlyCommission));
    setText("salon-out-yearly", formatTL(yearlyTotalLeak));
    setText("salon-out-gain", formatTL(yearlyProtected));

    return {
      title: "Kuaför, Berber & Güzellik Merkezi Özeti",
      lines: [
        "Haftalık boş kalan / son dakika iptal randevu: " + noshow,
        "Ortalama işlem / seans tutarı: " + formatTL(ticket),
        "Aylık toplam randevu: " + monthlyCount + " (Aracı komisyonu %" + comm + ")",
        "Aylık boş koltuk / seans kaybı: " + formatTL(monthlyEmptyLoss),
        "Aracı platforma ödenen aylık komisyon: " + formatTL(monthlyCommission),
        "Yıllık toplam gelir sızıntısı: " + formatTL(yearlyTotalLeak),
        "1 saat önce hatırlatma + %0 komisyon koruması: " + formatTL(yearlyProtected) + " / yıl"
      ]
    };
  }

  function calcErp() {
    var spend = Number(byId("erp-spend").value);
    var scrap = Number(byId("erp-scrap").value);
    var lag = Number(byId("erp-lag").value);
    var hours = Number(byId("erp-hours").value);

    setText("erp-spend-val", formatTL(spend));
    setText("erp-scrap-val", "%" + scrap.toString().replace(".", ","));
    setText("erp-lag-val", "%" + lag.toString().replace(".", ","));
    setText("erp-hours-val", hours + " saat / hafta");

    var monthlyScrap = Math.round(spend * (scrap / 100));
    var monthlyLag = Math.round(spend * (lag / 100));
    var yearlyCashLeak = (monthlyScrap + monthlyLag) * 12;
    var yearlySavedHours = Math.round(hours * 52 * 0.8);

    setText("erp-out-scrap", formatTL(monthlyScrap));
    setText("erp-out-lag", formatTL(monthlyLag));
    setText("erp-out-yearly", formatTL(yearlyCashLeak));
    setText("erp-out-hours", trNumber.format(yearlySavedHours) + " saat / yıl");

    return {
      title: "Üretim & Çok Şubeli KOBİ ERP Özeti",
      lines: [
        "Aylık hammadde ve ambalaj alımı: " + formatTL(spend),
        "Kayıt dışı süreç firesi: %" + scrap.toString().replace(".", ","),
        "Geç fiyat güncelleme marj kaybı: %" + lag.toString().replace(".", ","),
        "Aylık görünmeyen fire maliyeti: " + formatTL(monthlyScrap),
        "Aylık geç maliyet güncelleme kaybı: " + formatTL(monthlyLag),
        "Yıllık toplam görünmeyen nakit erimesi: " + formatTL(yearlyCashLeak),
        "Yıllık kurtarılabilir ekip mesaisi: " + trNumber.format(yearlySavedHours) + " saat / yıl"
      ]
    };
  }

  function switchTab(tabName) {
    activeTab = tabName;
    var buttons = document.querySelectorAll("[data-tab-target]");
    var panels = document.querySelectorAll("[data-tab-panel]");

    for (var i = 0; i < buttons.length; i += 1) {
      var btn = buttons[i];
      var isSelected = btn.getAttribute("data-tab-target") === tabName;
      btn.setAttribute("aria-selected", isSelected ? "true" : "false");
    }

    for (var j = 0; j < panels.length; j += 1) {
      var panel = panels[j];
      var isVisible = panel.getAttribute("data-tab-panel") === tabName;
      panel.hidden = !isVisible;
    }
  }

  function getCheckboxes() {
    return document.querySelectorAll("[data-check-id]");
  }

  function loadChecklist() {
    var saved = {};
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        saved = JSON.parse(raw);
      }
    } catch (err) {
      saved = {};
    }

    var boxes = getCheckboxes();
    for (var i = 0; i < boxes.length; i += 1) {
      var id = boxes[i].getAttribute("data-check-id");
      if (saved && saved[id]) {
        boxes[i].checked = true;
      }
    }
  }

  function saveAndRenderChecklist() {
    var boxes = getCheckboxes();
    var total = boxes.length;
    var checkedCount = 0;
    var state = {};

    for (var i = 0; i < total; i += 1) {
      var id = boxes[i].getAttribute("data-check-id");
      state[id] = Boolean(boxes[i].checked);
      if (boxes[i].checked) {
        checkedCount += 1;
      }
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // localStorage erişimi kapalı ortamlarda sessiz devam et
    }

    var pct = total > 0 ? Math.round((checkedCount / total) * 100) : 0;
    setText("checklist-score", checkedCount + " / " + total + " Tamamlandı · %" + pct);
    var bar = byId("checklist-progress");
    if (bar) {
      bar.style.width = pct + "%";
    }
    return { checkedCount: checkedCount, total: total, pct: pct };
  }

  function buildSummaryText() {
    var current =
      activeTab === "salon"
        ? calcSalon()
        : activeTab === "erp"
          ? calcErp()
          : calcRestoran();

    var score = saveAndRenderChecklist();
    var out = [
      current.title,
      "----------------------------------------"
    ];

    for (var i = 0; i < current.lines.length; i += 1) {
      out.push("- " + current.lines[i]);
    }

    out.push("");
    out.push("Otomasyon Hazırlık Skoru: " + score.checkedCount + " / " + score.total + " (%" + score.pct + ")");
    out.push("Hesaplayıcı: https://metinalici41.github.io/");
    out.push("Canlı Sistem Örnekleri: https://metinruzgar.com/");
    return out.join("\n");
  }

  function handleCopy() {
    var text = buildSummaryText();
    var statusEl = byId("copy-status");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          if (statusEl) {
            statusEl.textContent = "Hesap ve kontrol listesi özeti panoya kopyalandı.";
          }
        },
        function () {
          if (statusEl) {
            statusEl.textContent = "Tarayıcı panoya kopyalamaya izin vermedi; verileri ekrandan not alabilirsiniz.";
          }
        }
      );
    } else if (statusEl) {
      statusEl.textContent = "Pano desteği bu tarayıcıda kapalı; değerleri ekrandan inceleyebilirsiniz.";
    }
  }

  function handleResetChecklist() {
    var boxes = getCheckboxes();
    for (var i = 0; i < boxes.length; i += 1) {
      boxes[i].checked = false;
    }
    saveAndRenderChecklist();
    setText("copy-status", "Kontrol listesi sıfırlandı.");
  }

  function init() {
    var tabButtons = document.querySelectorAll("[data-tab-target]");
    for (var i = 0; i < tabButtons.length; i += 1) {
      tabButtons[i].addEventListener("click", function (ev) {
        var target = ev.currentTarget.getAttribute("data-tab-target");
        switchTab(target);
      });
    }

    var restInputs = ["rest-missed", "rest-conv", "rest-noshow", "rest-ticket"];
    for (var r = 0; r < restInputs.length; r += 1) {
      byId(restInputs[r]).addEventListener("input", calcRestoran);
    }

    var salonInputs = ["salon-noshow", "salon-ticket", "salon-monthly", "salon-comm"];
    for (var s = 0; s < salonInputs.length; s += 1) {
      byId(salonInputs[s]).addEventListener("input", calcSalon);
    }

    var erpInputs = ["erp-spend", "erp-scrap", "erp-lag", "erp-hours"];
    for (var e = 0; e < erpInputs.length; e += 1) {
      byId(erpInputs[e]).addEventListener("input", calcErp);
    }

    var boxes = getCheckboxes();
    for (var c = 0; c < boxes.length; c += 1) {
      boxes[c].addEventListener("change", saveAndRenderChecklist);
    }

    var copyBtn = byId("copy-summary-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", handleCopy);
    }

    var resetBtn = byId("reset-checklist-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", handleResetChecklist);
    }

    calcRestoran();
    calcSalon();
    calcErp();
    loadChecklist();
    saveAndRenderChecklist();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
