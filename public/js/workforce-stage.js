(function () {
  "use strict";

  var TEAMS = window.WORKFORCE_TEAMS;
  if (!TEAMS) return;

  var TEAM_ORDER = ["10xdev", "10xm", "10xd", "10xbiz"];
  var SHOWCASE_COPY = {
    "10xdev": {
      prefix: "10X",
      accent: "DEV",
      fnCode: "FUNCTION 01",
      desc: "We design, build, and ship software—platforms, products, and autonomous agent systems with clear scope and transparent pricing."
    },
    "10xm": {
      prefix: "10X",
      accent: "M",
      fnCode: "FUNCTION 02",
      desc: "Films, pitches, and content systems that make people stop, watch, and remember."
    },
    "10xd": {
      prefix: "10X",
      accent: "D",
      fnCode: "FUNCTION 03",
      desc: "Identity, interfaces, and imagery—how everything we make looks, feels, and is recognized."
    },
    "10xbiz": {
      prefix: "10X",
      accent: "BIZ",
      fnCode: "FUNCTION 04",
      desc: "Research, data, deals, and capability—the work that decides what gets built, and whether it worked."
    }
  };
  var SLOTS = [
    "Today · Evening",
    "Tomorrow · Morning",
    "Tomorrow · Afternoon",
    "This Week · Flexible"
  ];
  var WHATSAPP_URL = "https://wa.me/8801711019550";

  var state = {
    teamId: "10xdev",
    mode: "talk",
    page: 0,
    selectedServiceId: null,
    slot: SLOTS[1],
    speaking: false,
    matchedServiceId: null
  };

  var root = document.getElementById("workforce");
  if (!root) return;

  var elCardImg = document.getElementById("wfCardImg");
  var elCardGreeting = document.getElementById("wfCardGreeting");
  var elCardRole = document.getElementById("wfCardRole");
  var elCardConverseBtn = document.getElementById("wfCardConverseBtn");
  var elFnEyebrow = document.getElementById("wfFnEyebrow");
  var elFnTitle = document.getElementById("wfFnTitle");
  var elFnDesc = document.getElementById("wfFnDesc");
  var elTalkBtn = document.getElementById("wfTalkBtn");
  var elExploreBtn = document.getElementById("wfExploreBtn");
  var elThumbs = document.getElementById("wfThumbs");

  var elModal = document.getElementById("wfModal");
  var elModalClose = document.getElementById("wfModalClose");

  var elTeamTabs = document.getElementById("wfTeamTabs");
  var elModeTabs = document.getElementById("wfModeTabs");
  var elPortrait = document.getElementById("wfPortrait");
  var elSceneBadge = document.getElementById("wfSceneBadge");
  var elLeadName = document.getElementById("wfLeadName");
  var elLeadTitle = document.getElementById("wfLeadTitle");
  var elBubbleText = document.getElementById("wfBubbleText");
  var elSpeakBtn = document.getElementById("wfSpeakBtn");

  var elPanelTalk = document.getElementById("wfPanelTalk");
  var elPanelServices = document.getElementById("wfPanelServices");
  var elPanelBook = document.getElementById("wfPanelBook");

  var elTalkTitle = document.getElementById("wfTalkTitle");
  var elTalkSub = document.getElementById("wfTalkSub");
  var elQuickChips = document.getElementById("wfQuickChips");
  var elAnswerQ = document.getElementById("wfAnswerQ");
  var elAnswerA = document.getElementById("wfAnswerA");
  var elAnswerAction = document.getElementById("wfAnswerAction");
  var elAskForm = document.getElementById("wfAskForm");
  var elAskInput = document.getElementById("wfAskInput");

  var elSvcMeta = document.getElementById("wfSvcMeta");
  var elSvcPrev = document.getElementById("wfSvcPrev");
  var elSvcNext = document.getElementById("wfSvcNext");
  var elSvcPageInfo = document.getElementById("wfSvcPageInfo");
  var elSvcGrid = document.getElementById("wfSvcGrid");
  var elSpotName = document.getElementById("wfSpotName");
  var elSpotPrice = document.getElementById("wfSpotPrice");
  var elSpotTime = document.getElementById("wfSpotTime");
  var elSpotBounds = document.getElementById("wfSpotBounds");
  var elSpotRunning = document.getElementById("wfSpotRunning");
  var elSpotBookBtn = document.getElementById("wfSpotBookBtn");

  var elBookForm = document.getElementById("wfBookForm");
  var elBookName = document.getElementById("wfBookName");
  var elBookPhone = document.getElementById("wfBookPhone");
  var elBookEmail = document.getElementById("wfBookEmail");
  var elBookService = document.getElementById("wfBookService");
  var elBookHp = document.getElementById("wfBookHp");
  var elSlotChips = document.getElementById("wfSlotChips");
  var elBookSubmit = document.getElementById("wfBookSubmit");
  var elBookStatus = document.getElementById("wfBookStatus");
  var elBookSuccess = document.getElementById("wfBookSuccess");
  var elBookRef = document.getElementById("wfBookRef");
  var elBookSummary = document.getElementById("wfBookSummary");
  var elBookReset = document.getElementById("wfBookReset");

  function getTeam() {
    return TEAMS[state.teamId] || TEAMS["10xdev"];
  }

  function isMobile() {
    return window.innerWidth < 820;
  }

  function pageSize() {
    return isMobile() ? 3 : 4;
  }

  function pickSceneImage(team, sceneKey) {
    var mob = isMobile() && team.mobileImages ? team.mobileImages : null;
    var map = team.images || {};
    var fallbacks = {
      talk: ["shopfront", "hero", "welcome", "present"],
      answer: ["present", "welcome", "shopfront", "hero"],
      services: ["search", "stage", "present", "hero"],
      book: ["booking", "present", "hero", "shopfront"],
      celebrate: ["celebrate", "hero", "shopfront"]
    };
    var keys = fallbacks[sceneKey] || fallbacks.talk;
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (mob && mob[k]) return mob[k];
      if (map[k]) return map[k];
    }
    return team.heroImage || "/images/workforce/10xdev/shopfront.webp";
  }

  function setPortrait(team, sceneKey) {
    var src = pickSceneImage(team, sceneKey);
    if (elPortrait && elPortrait.getAttribute("src") !== src) {
      elPortrait.setAttribute("src", src);
    }
    if (elPortrait) {
      elPortrait.setAttribute("alt", team.leadName + " — " + team.leadTitle);
    }
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    state.speaking = false;
    if (elSpeakBtn) {
      elSpeakBtn.textContent = "▶ Listen";
      elSpeakBtn.setAttribute("aria-pressed", "false");
    }
  }

  function toggleSpeech() {
    if (!("speechSynthesis" in window)) return;
    if (state.speaking) {
      stopSpeech();
      return;
    }
    var text = elBubbleText ? elBubbleText.textContent : "";
    if (!text) return;
    try {
      window.speechSynthesis.cancel();
      var utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1.02;
      utter.onend = function () { stopSpeech(); };
      utter.onerror = function () { stopSpeech(); };
      state.speaking = true;
      elSpeakBtn.textContent = "⏹ Stop";
      elSpeakBtn.setAttribute("aria-pressed", "true");
      window.speechSynthesis.speak(utter);
    } catch (e) {
      stopSpeech();
    }
  }

  function setBubble(text) {
    stopSpeech();
    if (elBubbleText) {
      elBubbleText.textContent = text;
    }
  }

  function renderTeamTabs() {
    if (!elTeamTabs) return;
    var btns = elTeamTabs.querySelectorAll("[data-team]");
    for (var i = 0; i < btns.length; i++) {
      var id = btns[i].getAttribute("data-team");
      var active = id === state.teamId;
      btns[i].classList.toggle("is-active", active);
      btns[i].setAttribute("aria-selected", active ? "true" : "false");
    }
  }

  function renderModeTabs() {
    if (!elModeTabs) return;
    var btns = elModeTabs.querySelectorAll("[data-mode]");
    for (var i = 0; i < btns.length; i++) {
      var m = btns[i].getAttribute("data-mode");
      var active = m === state.mode;
      btns[i].classList.toggle("is-active", active);
      btns[i].setAttribute("aria-selected", active ? "true" : "false");
    }
    elPanelTalk.hidden = state.mode !== "talk";
    elPanelServices.hidden = state.mode !== "services";
    elPanelBook.hidden = state.mode !== "book";
  }

  function tokenize(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter(function (w) { return w.length > 1; });
  }

  function scoreMatch(tokens, haystack) {
    var hay = String(haystack || "").toLowerCase();
    var score = 0;
    for (var i = 0; i < tokens.length; i++) {
      if (hay.indexOf(tokens[i]) !== -1) score += 1;
    }
    return score;
  }

  function answerQuestion(team, rawQuery) {
    var q = String(rawQuery || "").trim();
    var tokens = tokenize(q);
    var faqs = team.faqs || [];
    var services = team.services || [];

    // 1. Check FAQs
    var bestFaq = null;
    var bestFaqScore = 0;
    for (var i = 0; i < faqs.length; i++) {
      var s = scoreMatch(tokens, faqs[i].q + " " + faqs[i].a);
      if (s > bestFaqScore) {
        bestFaqScore = s;
        bestFaq = faqs[i];
      }
    }

    // 2. Check Services
    var bestSvc = null;
    var bestSvcScore = 0;
    for (var j = 0; j < services.length; j++) {
      var sv = services[j];
      var hay = [sv.name, sv.cat, sv.desc, sv.tech, (sv.kw || []).join(" ")].join(" ");
      var sc = scoreMatch(tokens, hay);
      if (sc > bestSvcScore) {
        bestSvcScore = sc;
        bestSvc = sv;
      }
    }

    var isPriceIntent = /\b(price|cost|budget|bdt|taka|usd|how much|rate|fee|pricing)\b/i.test(q);
    var isTimeIntent = /\b(time|timeline|long|days|week|deliver|fast|turnaround)\b/i.test(q);
    var isBookIntent = /\b(book|call|consult|meet|schedule|appointment|start)\b/i.test(q);

    if (bestFaq && bestFaqScore >= 2 && bestFaqScore >= bestSvcScore) {
      return {
        question: q,
        answer: bestFaq.a,
        bubble: bestFaq.a,
        service: bestSvcScore >= 2 ? bestSvc : null
      };
    }

    if (bestSvc && bestSvcScore >= 1) {
      var ans = bestSvc.name + " (" + bestSvc.priceLabel + " / " + bestSvc.priceBdtLabel + "): ";
      if (isTimeIntent) {
        ans += bestSvc.time + ". " + bestSvc.bounds;
      } else if (isPriceIntent) {
        ans += bestSvc.desc + " " + bestSvc.runningCost;
      } else {
        ans += bestSvc.desc + " " + bestSvc.time + ".";
      }
      return {
        question: q,
        answer: ans,
        bubble: bestSvc.name + " starts at " + bestSvc.priceLabel + " (" + bestSvc.priceBdtLabel + "). " + bestSvc.time + ".",
        service: bestSvc
      };
    }

    if (isPriceIntent) {
      var minUsd = Infinity;
      var maxUsd = 0;
      for (var k = 0; k < services.length; k++) {
        if (services[k].priceUsd && services[k].priceUsd < minUsd) minUsd = services[k].priceUsd;
        var top = services[k].priceMaxUsd || services[k].priceUsd || 0;
        if (top > maxUsd) maxUsd = top;
      }
      var rate = window.WORKFORCE_USD_TO_BDT || 120;
      var rangeText = "Indicative packages run from $" + minUsd + " (৳" + (minUsd * rate).toLocaleString("en-US") + ") up to $" + maxUsd + " (৳" + (maxUsd * rate).toLocaleString("en-US") + "). " + (team.introLines ? team.introLines.budget : "");
      return {
        question: q,
        answer: rangeText,
        bubble: rangeText,
        service: services[0] || null
      };
    }

    if (isBookIntent) {
      var bText = (team.introLines && team.introLines.booking) || "Pick a slot in Book Consultation and we will confirm your fixed quote and running-cost estimate.";
      return {
        question: q,
        answer: bText,
        bubble: bText,
        service: services[0] || null,
        suggestBook: true
      };
    }

    if (bestFaq) {
      return {
        question: q,
        answer: bestFaq.a,
        bubble: bestFaq.a,
        service: null
      };
    }

    var fallback = (team.introLines && team.introLines.discovery) || team.tagline;
    return {
      question: q,
      answer: fallback,
      bubble: fallback,
      service: services[0] || null
    };
  }

  function renderAnswerCard(res) {
    if (!elAnswerQ || !elAnswerA || !elAnswerAction) return;
    elAnswerQ.textContent = res.question;
    elAnswerA.textContent = res.answer;
    while (elAnswerAction.firstChild) elAnswerAction.removeChild(elAnswerAction.firstChild);

    if (res.service) {
      state.matchedServiceId = res.service.id;
      var pill = document.createElement("span");
      pill.className = "wf-ans-pill";
      pill.textContent = res.service.name + " · " + res.service.priceLabel + " (" + res.service.priceBdtLabel + ")";
      elAnswerAction.appendChild(pill);

      var btnInspect = document.createElement("button");
      btnInspect.type = "button";
      btnInspect.className = "wf-mini-btn";
      btnInspect.textContent = "Inspect Service →";
      btnInspect.addEventListener("click", function () {
        state.selectedServiceId = res.service.id;
        setMode("services");
      });
      elAnswerAction.appendChild(btnInspect);
    }

    var btnBook = document.createElement("button");
    btnBook.type = "button";
    btnBook.className = "wf-mini-btn primary";
    btnBook.textContent = "Book Call →";
    btnBook.addEventListener("click", function () {
      if (res.service) state.selectedServiceId = res.service.id;
      setMode("book");
    });
    elAnswerAction.appendChild(btnBook);
  }

  function renderTalkPanel(team) {
    elTalkTitle.textContent = "Talk to " + team.leadName;
    elTalkSub.textContent = team.tagline;
    elAskInput.placeholder = "Ask " + team.leadName + " about scope, BDT pricing, or timelines...";

    while (elQuickChips.firstChild) elQuickChips.removeChild(elQuickChips.firstChild);
    var faqs = team.faqs || [];
    var chips = [];
    for (var i = 0; i < Math.min(3, faqs.length); i++) {
      chips.push({ label: faqs[i].q, query: faqs[i].q });
    }
    chips.push({ label: "Pricing in USD & BDT?", query: "What is the pricing in USD and BDT?" });

    chips.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "wf-qchip";
      b.textContent = c.label;
      b.addEventListener("click", function () {
        var res = answerQuestion(team, c.query);
        setPortrait(team, "answer");
        setBubble(res.bubble);
        renderAnswerCard(res);
      });
      elQuickChips.appendChild(b);
    });

    var greeting = (team.introLines && team.introLines.greeting) || team.tagline;
    renderAnswerCard({
      question: "Welcome to " + team.shortLabel,
      answer: greeting,
      bubble: greeting,
      service: team.services && team.services[0] ? team.services[0] : null
    });
  }

  function renderSpotlight(team, svc) {
    if (!svc) return;
    elSpotName.textContent = svc.name + " · " + svc.cat;
    elSpotPrice.textContent = svc.priceLabel + "  (" + svc.priceBdtLabel + ")";
    elSpotTime.textContent = svc.time || "Indicative delivery by scope";
    elSpotBounds.textContent = svc.bounds || svc.desc || "";
    elSpotRunning.textContent = svc.runningCost || team.pricingNote || "";
    elSpotBookBtn.onclick = function () {
      state.selectedServiceId = svc.id;
      setMode("book");
    };
  }

  function renderServicesPanel(team) {
    var list = team.services || [];
    var size = pageSize();
    var totalPages = Math.max(1, Math.ceil(list.length / size));
    if (state.page >= totalPages) state.page = totalPages - 1;
    if (state.page < 0) state.page = 0;

    var start = state.page * size;
    var slice = list.slice(start, start + size);

    var selected = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === state.selectedServiceId) {
        selected = list[i];
        break;
      }
    }
    if (!selected && slice.length) {
      selected = slice[0];
      state.selectedServiceId = selected.id;
    }

    elSvcMeta.textContent = team.shortLabel + " Catalog · " + list.length + " services";
    elSvcPageInfo.textContent = "Page " + (state.page + 1) + " / " + totalPages;
    elSvcPrev.disabled = state.page === 0;
    elSvcNext.disabled = state.page >= totalPages - 1;

    while (elSvcGrid.firstChild) elSvcGrid.removeChild(elSvcGrid.firstChild);
    slice.forEach(function (svc) {
      var card = document.createElement("button");
      card.type = "button";
      card.className = "wf-svc-card" + (selected && selected.id === svc.id ? " is-selected" : "");
      card.setAttribute("aria-pressed", selected && selected.id === svc.id ? "true" : "false");

      var cat = document.createElement("span");
      cat.className = "wf-svc-cat";
      cat.textContent = svc.cat;

      var name = document.createElement("strong");
      name.className = "wf-svc-name";
      name.textContent = svc.name;

      var price = document.createElement("span");
      price.className = "wf-svc-price";
      price.textContent = svc.priceLabel + " · " + svc.priceBdtLabel;

      card.appendChild(cat);
      card.appendChild(name);
      card.appendChild(price);

      card.addEventListener("click", function () {
        state.selectedServiceId = svc.id;
        renderServicesPanel(team);
        setBubble(svc.name + " (" + svc.priceLabel + " / " + svc.priceBdtLabel + ") — " + svc.desc);
      });

      elSvcGrid.appendChild(card);
    });

    renderSpotlight(team, selected);
  }

  function renderBookPanel(team) {
    while (elBookService.firstChild) elBookService.removeChild(elBookService.firstChild);
    var services = team.services || [];
    services.forEach(function (svc) {
      var opt = document.createElement("option");
      opt.value = team.shortLabel + " — " + svc.name + " (" + svc.priceLabel + ")";
      opt.textContent = svc.name + " · " + svc.priceLabel + " (" + svc.priceBdtLabel + ")";
      if (state.selectedServiceId === svc.id) opt.selected = true;
      elBookService.appendChild(opt);
    });
    var genOpt = document.createElement("option");
    genOpt.value = team.shortLabel + " — General Discovery / Custom Scope";
    genOpt.textContent = "General Discovery / Custom Scope";
    elBookService.appendChild(genOpt);

    while (elSlotChips.firstChild) elSlotChips.removeChild(elSlotChips.firstChild);
    SLOTS.forEach(function (slot) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "wf-slot-chip" + (state.slot === slot ? " is-active" : "");
      b.setAttribute("aria-pressed", state.slot === slot ? "true" : "false");
      b.textContent = slot;
      b.addEventListener("click", function () {
        state.slot = slot;
        renderBookPanel(team);
      });
      elSlotChips.appendChild(b);
    });
  }

  function setMode(mode) {
    state.mode = mode;
    var team = getTeam();
    renderModeTabs();
    if (mode === "talk") {
      setPortrait(team, "talk");
    } else if (mode === "services") {
      setPortrait(team, "services");
      renderServicesPanel(team);
      setBubble((team.introLines && team.introLines.services) || team.tagline);
    } else if (mode === "book") {
      elBookForm.hidden = false;
      elBookSuccess.hidden = true;
      elBookStatus.textContent = "";
      setPortrait(team, "book");
      renderBookPanel(team);
      setBubble((team.introLines && team.introLines.booking) || team.tagline);
    }
  }

  function renderShowcase(team) {
    var meta = SHOWCASE_COPY[team.id] || SHOWCASE_COPY["10xdev"];
    if (elCardImg) {
      elCardImg.setAttribute("src", team.heroImage || "/images/workforce/leads/arif.jpg");
      elCardImg.setAttribute("alt", team.leadName + " — " + team.leadTitle + ", GRO10X");
    }
    if (elCardGreeting) elCardGreeting.textContent = "Hi, I'm " + team.leadName;
    if (elCardRole) elCardRole.textContent = team.leadTitle + " · GRO10X";
    if (elFnEyebrow) elFnEyebrow.textContent = "10XWORKFORCE · " + meta.fnCode;
    if (elFnTitle) {
      while (elFnTitle.firstChild) elFnTitle.removeChild(elFnTitle.firstChild);
      elFnTitle.appendChild(document.createTextNode(meta.prefix));
      var em = document.createElement("span");
      em.className = "wf-fn-em";
      em.textContent = meta.accent;
      elFnTitle.appendChild(em);
    }
    if (elFnDesc) elFnDesc.textContent = meta.desc;
    if (elTalkBtn) elTalkBtn.textContent = "Talk to " + team.leadName;
    if (elExploreBtn) elExploreBtn.textContent = "Explore " + (team.services || []).length + " Services";
    if (elThumbs) {
      var thumbs = elThumbs.querySelectorAll("[data-wf-team]");
      for (var i = 0; i < thumbs.length; i++) {
        var active = thumbs[i].getAttribute("data-wf-team") === team.id;
        thumbs[i].classList.toggle("is-active", active);
        thumbs[i].setAttribute("aria-selected", active ? "true" : "false");
      }
    }
  }

  function openModal(mode) {
    if (!elModal) return;
    setMode(mode || "talk");
    elModal.classList.add("open");
    elModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (elModalClose) elModalClose.focus();
  }

  function closeModal() {
    if (!elModal || !elModal.classList.contains("open")) return;
    stopSpeech();
    elModal.classList.remove("open");
    elModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function selectTeam(teamId) {
    if (!TEAMS[teamId]) return;
    state.teamId = teamId;
    state.page = 0;
    state.selectedServiceId = TEAMS[teamId].services && TEAMS[teamId].services[0] ? TEAMS[teamId].services[0].id : null;
    var team = getTeam();
    renderShowcase(team);
    renderTeamTabs();
    elSceneBadge.textContent = team.functionCode + " · " + team.shortLabel;
    elLeadName.textContent = team.leadName;
    elLeadTitle.textContent = team.leadTitle;
    setBubble((team.introLines && team.introLines.greeting) || team.tagline);
    renderTalkPanel(team);
    renderServicesPanel(team);
    renderBookPanel(team);
    setMode(state.mode);
  }

  // Event bindings
  if (elThumbs) {
    elThumbs.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-wf-team]");
      if (btn) selectTeam(btn.getAttribute("data-wf-team"));
    });
  }

  if (elCardConverseBtn) {
    elCardConverseBtn.addEventListener("click", function () { openModal("talk"); });
  }
  if (elTalkBtn) {
    elTalkBtn.addEventListener("click", function () { openModal("talk"); });
  }
  if (elExploreBtn) {
    elExploreBtn.addEventListener("click", function () { openModal("services"); });
  }
  if (elModalClose) {
    elModalClose.addEventListener("click", closeModal);
  }
  if (elModal) {
    elModal.addEventListener("click", function (e) {
      if (e.target === elModal) closeModal();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  if (elTeamTabs) {
    elTeamTabs.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-team]");
      if (btn) selectTeam(btn.getAttribute("data-team"));
    });
  }

  if (elModeTabs) {
    elModeTabs.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-mode]");
      if (btn) setMode(btn.getAttribute("data-mode"));
    });
  }

  if (elSpeakBtn) {
    elSpeakBtn.addEventListener("click", toggleSpeech);
  }

  if (elAskForm) {
    elAskForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = elAskInput.value.trim();
      if (!q) return;
      var team = getTeam();
      var res = answerQuestion(team, q);
      setPortrait(team, "answer");
      setBubble(res.bubble);
      renderAnswerCard(res);
      elAskInput.value = "";
    });
  }

  if (elSvcPrev) {
    elSvcPrev.addEventListener("click", function () {
      if (state.page > 0) {
        state.page -= 1;
        renderServicesPanel(getTeam());
      }
    });
  }

  if (elSvcNext) {
    elSvcNext.addEventListener("click", function () {
      var team = getTeam();
      var maxPage = Math.max(0, Math.ceil((team.services || []).length / pageSize()) - 1);
      if (state.page < maxPage) {
        state.page += 1;
        renderServicesPanel(team);
      }
    });
  }

  if (elBookForm) {
    elBookForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var team = getTeam();
      var name = elBookName.value.trim();
      var phone = elBookPhone.value.trim();
      var email = elBookEmail.value.trim();
      var service = elBookService.value;
      var hp = elBookHp ? elBookHp.value : "";

      if (!name) {
        elBookStatus.textContent = "Please enter your name.";
        elBookName.focus();
        return;
      }
      if (!phone && !email) {
        elBookStatus.textContent = "Please enter a Phone / WhatsApp number or Email.";
        elBookPhone.focus();
        return;
      }

      elBookSubmit.disabled = true;
      elBookSubmit.textContent = "Booking...";
      elBookStatus.textContent = "Confirming your consultation...";

      fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contactPerson: name,
          company: team.shortLabel + " Consultation",
          email: email,
          phone: phone,
          whatsapp: phone,
          service: service,
          source: "Digital Workforce — " + team.shortLabel,
          notes: "Preferred slot: " + state.slot + " | Lead: " + team.leadName,
          website_url: hp
        })
      })
        .then(function (r) {
          return r.json().then(function (data) {
            return { ok: r.ok, data: data };
          });
        })
        .then(function (res) {
          if (!res.ok || !res.data || !res.data.success) {
            throw new Error((res.data && res.data.error) || "Booking failed");
          }
          var lead = res.data.lead || {};
          var leadId = lead.id || "CONFIRMED";
          elBookForm.hidden = true;
          elBookSuccess.hidden = false;
          elBookRef.textContent = "Reference: " + leadId;
          elBookSummary.textContent =
            name + " · " + service + " · Slot: " + state.slot +
            ". Our " + team.leadName + " team will reach out shortly.";
          setPortrait(team, "celebrate");
          setBubble("Booked! Reference " + leadId + " is confirmed for " + state.slot + ".");
          elBookStatus.textContent = "";
        })
        .catch(function (err) {
          elBookStatus.textContent =
            (err && err.message ? err.message + " — " : "") +
            "You can also message us directly on WhatsApp (+880 1711-019550).";
        })
        .finally(function () {
          elBookSubmit.disabled = false;
          elBookSubmit.textContent = "Confirm Consultation →";
        });
    });
  }

  if (elBookReset) {
    elBookReset.addEventListener("click", function () {
      elBookForm.reset();
      elBookForm.hidden = false;
      elBookSuccess.hidden = true;
      elBookStatus.textContent = "";
      setMode("book");
    });
  }

  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (state.mode === "services") renderServicesPanel(getTeam());
    }, 150);
  });

  // Boot
  selectTeam(TEAM_ORDER[0]);
})();
