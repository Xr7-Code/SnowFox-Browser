// SnowFoxOS Browser — user.js
// Wird bei jedem Start angewendet; Änderungen in about:config werden beim Neustart zurückgesetzt.

// === Vertikale Tabs (nativ) ===
user_pref("sidebar.verticalTabs", true);
user_pref("sidebar.revamp", true);
user_pref("sidebar.position_start", true);

// === Sidebar links fixieren, nicht automatisch ausblenden ===
user_pref("sidebar.main.tools", "history,bookmarks");
user_pref("sidebar.notification.badge", false);

// === Horizontale Tab-Leiste ausblenden (bei vertikalen Tabs redundant) ===
user_pref("browser.tabs.tabmanager.enabled", false);

// === Suchleiste / Adressleiste ===
user_pref("browser.search.suggest.enabled", false);
user_pref("browser.urlbar.suggest.searches", false);
user_pref("browser.urlbar.suggest.history", false);
user_pref("browser.urlbar.suggest.bookmark", false);
user_pref("browser.urlbar.suggest.openpage", false);
user_pref("browser.urlbar.suggest.topsites", false);

// === Keine KI / kein Chatbot in der Sidebar ===
user_pref("browser.ml.chat.enabled", false);
user_pref("browser.ml.chat.sidebar", false);
user_pref("browser.ml.enable", false);

// === Kein Tab-Sharing / keine Geräte-Synchronisierung ===
user_pref("identity.fxaccounts.enabled", false);
user_pref("services.sync.engine.tabs", false);
user_pref("services.sync.engine.history", false);
user_pref("services.sync.engine.bookmarks", false);
user_pref("services.sync.engine.passwords", false);

// === Telemetrie / Studien (doppelte Absicherung) ===
user_pref("datareporting.healthreport.uploadEnabled", false);
user_pref("datareporting.policy.dataSubmissionEnabled", false);
user_pref("app.shield.optoutstudies.enabled", false);
user_pref("browser.discovery.enabled", false);

// === Startseite minimieren ===
user_pref("browser.startup.homepage", "about:blank");
user_pref("browser.newtabpage.enabled", false);
user_pref("browser.newtab.preload", false);

// === Keine Pocket / keine Werbung ===
user_pref("extensions.pocket.enabled", false);
user_pref("browser.newtabpage.activity-stream.feeds.section.topstories", false);
user_pref("browser.newtabpage.activity-stream.showSponsored", false);
user_pref("browser.newtabpage.activity-stream.showSponsoredTopSites", false);

// === UI-Chrome-Anpassungen aktivieren (für userChrome.css) ===
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);

// === Keine automatische Update-Aufforderung (ESR wird über apt aktualisiert) ===
user_pref("app.update.auto", false);
user_pref("app.update.enabled", false);

// === Kein „What's New" / keine Empfehlungen ===
user_pref("browser.messaging-system.whatsNewPanel.enabled", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.addons", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.features", false);
