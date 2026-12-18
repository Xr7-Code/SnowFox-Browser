// SnowFoxOS Browser — user.js
// Nightfox theme / XDG profile path compatible (Firefox ESR 153+)

// === Vertikale Tabs (nativ) ===
user_pref("sidebar.verticalTabs", true);
user_pref("sidebar.revamp", true);
user_pref("sidebar.position_start", true);
user_pref("sidebar.expanded", true);
user_pref("sidebar.visibility", "always-show");
user_pref("browser.verticaltabs.sidebar-always-open", true);

// === Dark Mode erzwingen (nightfox) ===
user_pref("ui.systemUsesDarkTheme", 1);
user_pref("browser.theme.content-theme", 0);
user_pref("browser.theme.toolbar-theme", 0);
user_pref("layout.css.prefers-color-scheme.content-override", 0);
user_pref("devtools.theme", "dark");
user_pref("reader.color_scheme", "dark");
user_pref("pdfjs.viewerCssTheme", 2);
user_pref("browser.download.always_ask_before_handling_new_types", true);
user_pref("widget.content.allow-gtk-dark-theme", true);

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
user_pref("browser.ml.linkPreview.enabled", false);

// === Firefox-Konto / Sync / Tab-Sharing deaktivieren ===
user_pref("identity.fxaccounts.enabled", false);
user_pref("services.sync.engine.tabs", false);
user_pref("services.sync.engine.history", false);
user_pref("services.sync.engine.bookmarks", false);
user_pref("services.sync.engine.passwords", false);
user_pref("services.sync.enabled", false);

// === Telemetrie / Studien ===
user_pref("datareporting.healthreport.uploadEnabled", false);
user_pref("datareporting.policy.dataSubmissionEnabled", false);
user_pref("app.shield.optoutstudies.enabled", false);
user_pref("browser.discovery.enabled", false);

// === Neue Tab-Seite komplett deaktivieren / blank ===
user_pref("browser.startup.homepage", "about:blank");
user_pref("browser.startup.homepage_override.mstone", "ignore");
user_pref("browser.newtabpage.enabled", false);
user_pref("browser.newtab.preload", false);
user_pref("browser.newtabpage.activity-stream.feeds.topsites", false);
user_pref("browser.newtabpage.activity-stream.feeds.section.highlights", false);
user_pref("browser.newtabpage.activity-stream.feeds.section.topstories", false);
user_pref("browser.newtabpage.activity-stream.showSearch", false);
user_pref("browser.newtabpage.activity-stream.showSponsored", false);
user_pref("browser.newtabpage.activity-stream.showSponsoredTopSites", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.addons", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.features", false);

// === Pocket / Werbung ===
user_pref("extensions.pocket.enabled", false);
user_pref("browser.newtabpage.activity-stream.section.highlights.includePocket", false);

// === userChrome.css & userContent.css aktivieren ===
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);

// === Automatische Updates deaktivieren (ESR kommt über apt) ===
user_pref("app.update.auto", false);
user_pref("app.update.enabled", false);

// === What's New / Empfehlungen ===
user_pref("browser.messaging-system.whatsNewPanel.enabled", false);

// === UI-Dichte / Minimalismus ===
user_pref("browser.uidensity", 1);
user_pref("browser.compactmode.show", true);
user_pref("browser.tabs.inTitlebar", 1);
user_pref("browser.toolbars.bookmarks.visibility", "never");
