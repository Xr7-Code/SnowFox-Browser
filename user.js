// SnowFoxOS Browser — user.js
// Wird bei jedem Start angewendet

// === Vertikale Tabs (nativ) ===
user_pref("sidebar.verticalTabs", true);
user_pref("sidebar.revamp", true);
user_pref("sidebar.position_start", true);

// === Horizontale Tab-Leiste ausblenden ===
user_pref("browser.tabs.tabmanager.enabled", false);

// === Adressleisten-Vorschläge minimieren ===
user_pref("browser.search.suggest.enabled", false);
user_pref("browser.urlbar.suggest.searches", false);
user_pref("browser.urlbar.suggest.history", false);
user_pref("browser.urlbar.suggest.bookmark", false);
user_pref("browser.urlbar.suggest.openpage", false);
user_pref("browser.urlbar.suggest.topsites", false);

// === KI / Chatbot deaktivieren ===
user_pref("browser.ml.chat.enabled", false);
user_pref("browser.ml.chat.sidebar", false);
user_pref("browser.ml.enable", false);

// === Firefox-Konto / Sync / Tab-Sharing deaktivieren ===
user_pref("identity.fxaccounts.enabled", false);
user_pref("services.sync.engine.tabs", false);
user_pref("services.sync.engine.history", false);
user_pref("services.sync.engine.bookmarks", false);
user_pref("services.sync.engine.passwords", false);

// === Telemetrie ===
user_pref("datareporting.healthreport.uploadEnabled", false);
user_pref("datareporting.policy.dataSubmissionEnabled", false);
user_pref("app.shield.optoutstudies.enabled", false);
user_pref("browser.discovery.enabled", false);

// === Neue Tab-Seite minimieren ===
user_pref("browser.startup.homepage", "about:blank");
user_pref("browser.newtabpage.enabled", false);
user_pref("browser.newtab.preload", false);

// === Pocket / Werbung ===
user_pref("extensions.pocket.enabled", false);
user_pref("browser.newtabpage.activity-stream.feeds.section.topstories", false);
user_pref("browser.newtabpage.activity-stream.showSponsored", false);
user_pref("browser.newtabpage.activity-stream.showSponsoredTopSites", false);

// === userChrome.css aktivieren ===
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);

// === Automatische Updates deaktivieren (ESR wird über apt aktualisiert) ===
user_pref("app.update.auto", false);
user_pref("app.update.enabled", false);

// === What's New / Empfehlungen ===
user_pref("browser.messaging-system.whatsNewPanel.enabled", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.addons", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.features", false);

// === Neue Tab-Seite komplett deaktivieren ===
user_pref("browser.newtabpage.enabled", false);
user_pref("browser.newtabpage.activity-stream.feeds.topsites", false);
user_pref("browser.newtabpage.activity-stream.feeds.section.highlights", false);
user_pref("browser.newtabpage.activity-stream.feeds.section.topstories", false);
user_pref("browser.newtabpage.activity-stream.showSearch", false);
user_pref("browser.newtabpage.activity-stream.showSponsored", false);
user_pref("browser.newtabpage.activity-stream.showSponsoredTopSites", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.addons", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.features", false);
user_pref("browser.startup.homepage", "about:blank");
user_pref("browser.startup.homepage_override.mstone", "ignore");
