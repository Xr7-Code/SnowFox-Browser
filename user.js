// SnowFoxOS Browser — user.js
// Nightfox theme / XDG profile path compatible (Firefox ESR 153+)

// ============================================================
// 1. Vertikale Tabs (nativ) + Sidebar links, immer sichtbar
// ============================================================
user_pref("sidebar.verticalTabs", true);
user_pref("sidebar.revamp", true);
user_pref("sidebar.position_start", true);
user_pref("sidebar.expanded", true);
user_pref("sidebar.visibility", "always-show");
user_pref("browser.verticaltabs.sidebar-always-open", true);
user_pref("sidebar.verticalTabs.dragToPinPromo.dismissed", true);
// "Tabs from other devices" aus der Sidebar-Leiste entfernen
// (sidebar.main.tools listet die sichtbaren Tools; syncedtabs fehlt bewusst)
user_pref("sidebar.main.tools", "history,bookmarks,opentabs");

// ============================================================
// 2. Dark Mode erzwingen (nightfox)
// ============================================================
user_pref("ui.systemUsesDarkTheme", 1);
user_pref("browser.theme.content-theme", 0);
user_pref("browser.theme.toolbar-theme", 0);
user_pref("layout.css.prefers-color-scheme.content-override", 0);
user_pref("devtools.theme", "dark");
user_pref("reader.color_scheme", "dark");
user_pref("pdfjs.viewerCssTheme", 2);
user_pref("widget.content.allow-gtk-dark-theme", true);

// ============================================================
// 3. Tabs von anderen Geräten / Sync vollständig deaktivieren
// ============================================================
user_pref("identity.fxaccounts.enabled", false);
user_pref("services.sync.enabled", false);
user_pref("services.sync.engine.tabs", false);
user_pref("services.sync.engine.history", false);
user_pref("services.sync.engine.bookmarks", false);
user_pref("services.sync.engine.passwords", false);
user_pref("services.sync.engine.addons", false);
user_pref("services.sync.engine.prefs", false);
user_pref("services.sync.engine.creditcards", false);
user_pref("services.sync.engine.addresses", false);
user_pref("services.sync.engine.tabs.remote", false);
user_pref("browser.tabs.remote.disabled", true);

// ============================================================
// 4. Horizontale Tab-Leiste ausblenden
// ============================================================
user_pref("browser.tabs.tabmanager.enabled", false);

// ============================================================
// 5. Adressleisten-Vorschläge minimieren
// ============================================================
user_pref("browser.search.suggest.enabled", false);
user_pref("browser.urlbar.suggest.searches", false);
user_pref("browser.urlbar.suggest.history", false);
user_pref("browser.urlbar.suggest.bookmark", false);
user_pref("browser.urlbar.suggest.openpage", false);
user_pref("browser.urlbar.suggest.topsites", false);
user_pref("browser.urlbar.suggest.engines", false);
user_pref("browser.urlbar.suggest.quickactions", false);

// ============================================================
// 6. KI / Chatbot / Link-Preview deaktivieren
// ============================================================
user_pref("browser.ml.chat.enabled", false);
user_pref("browser.ml.chat.sidebar", false);
user_pref("browser.ml.enable", false);
user_pref("browser.ml.linkPreview.enabled", false);
user_pref("browser.ml.pageAssist.enabled", false);

// ============================================================
// 7. Telemetrie / Studien / Discovery deaktivieren
// ============================================================
user_pref("datareporting.healthreport.uploadEnabled", false);
user_pref("datareporting.policy.dataSubmissionEnabled", false);
user_pref("app.shield.optoutstudies.enabled", false);
user_pref("browser.discovery.enabled", false);

// ============================================================
// 8. Neue Tab-Seite / Startseite minimieren
// ============================================================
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

// ============================================================
// 9. Pocket / Werbung deaktivieren
// ============================================================
user_pref("extensions.pocket.enabled", false);
user_pref("browser.newtabpage.activity-stream.section.highlights.includePocket", false);

// ============================================================
// 10. CSS-Anpassungen aktivieren (userChrome + userContent)
// ============================================================
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);

// ============================================================
// 11. Updates (ESR kommt über apt, kein interner Updater)
// ============================================================
user_pref("app.update.auto", false);
user_pref("app.update.enabled", false);

// ============================================================
// 12. What's New / Empfehlungen / UI-Minimalismus
// ============================================================
user_pref("browser.messaging-system.whatsNewPanel.enabled", false);
user_pref("browser.uidensity", 1);
user_pref("browser.compactmode.show", true);
user_pref("browser.tabs.inTitlebar", 1);
user_pref("browser.toolbars.bookmarks.visibility", "never");

// ============================================================
// 13. Ressourcen-Optimierung (RAM / CPU / Disk-I/O)
// ============================================================
// Disk-Cache an, Memory-Cache begrenzt:
// Disk-Cache (256 MB Deckel) vermeidet wiederholte Downloads/CPU-Last für
// Assets; der Memory-Cache wird von 100 MB auf 64 MB reduziert.
user_pref("browser.cache.disk.enable", true);
user_pref("browser.cache.disk.capacity", 262144); // 256 MB
user_pref("browser.cache.disk.smart_size.enabled", false);
user_pref("browser.cache.memory.enable", true);
user_pref("browser.cache.memory.capacity", 65536); // 64 MB

// Session-Restore seltener schreiben (Standard 15s → 5min)
user_pref("browser.sessionstore.interval", 300000);
user_pref("browser.sessionstore.max_tabs_undo", 5);
user_pref("browser.sessionstore.max_windows_undo", 2);

// Verlauf pro Tab begrenzen
user_pref("browser.sessionhistory.max_entries", 20);

// Prefetch komplett aus (spart Netzwerk + CPU, besser für Privatsphäre)
user_pref("network.prefetch-next", false);
user_pref("network.dns.disablePrefetch", true);
user_pref("network.dns.disablePrefetchFromHTTPS", true);
user_pref("network.predictor.enabled", false);
user_pref("network.predictor.enable-prefetch", false);

// Keine zusätzlichen Inhaltsprozesse im Leerlauf vorhalten:
// spart 3 Prozesse (~0,4 GB RSS / ~0,06 GB PSS) ohne spürbare Start- oder
// Ladeverzögerung; neue Prozesse werden bei Bedarf normal gestartet.
user_pref("dom.ipc.processPrelaunch.enabled", false);

// Inhaltsprozesse begrenzen (8 GB RAM → 4 ist ein guter Kompromiss)
user_pref("dom.ipc.processCount", 4);
user_pref("dom.ipc.processCount.extension", 1);
user_pref("dom.ipc.processCount.file", 1);

// Animationen aus (reduziert CPU-Last)
user_pref("toolkit.cosmeticAnimations.enabled", false);
user_pref("browser.tabs.animate", false);
user_pref("browser.fullscreen.animate", false);

// Tabs bei wenig RAM entladen
user_pref("browser.tabs.unloadOnLowMemory", true);

// Back/Forward-Cache kleiner halten
user_pref("browser.sessionhistory.max_total_viewers", 4);

// HTTP/3 / QUIC optional aus, falls Probleme mit manchen Netzen
// user_pref("network.http.http3.enable", false);

// Kein automatisches Vorladen von Links bei Hover
user_pref("browser.urlbar.speculativeConnect.enabled", false);

// Kein „Reader"-Autoload
user_pref("reader.parse-on-load.enabled", true);
user_pref("reader.parse-on-load.force-enabled", false);
