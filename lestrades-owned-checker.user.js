// ==UserScript==
// @name         Lestrade's - Steam ownership check
// @namespace    https://github.com/DutchProcrastinator/lestrades-owned-checker
// @version      1.0.1
// @icon         https://raw.githubusercontent.com/DutchProcrastinator/lestrades-owned-checker/main/icon.png
// @description  Shows on Lestrade's whether you already own each Steam game or DLC, plus an "own X of Y" count on bundle pages
// @author       DutchProcrastinator
// @license      GPL-3.0-or-later
// @homepageURL  https://github.com/DutchProcrastinator/lestrades-owned-checker
// @supportURL   https://github.com/DutchProcrastinator/lestrades-owned-checker/issues
// @updateURL    https://raw.githubusercontent.com/DutchProcrastinator/lestrades-owned-checker/main/lestrades-owned-checker.user.js
// @downloadURL  https://raw.githubusercontent.com/DutchProcrastinator/lestrades-owned-checker/main/lestrades-owned-checker.user.js
// @match        https://lestrades.com/*
// @match        https://www.lestrades.com/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @connect      store.steampowered.com
// @run-at       document-idle
// @noframes
// ==/UserScript==

(function () {
    'use strict';

    const USERDATA_URL = 'https://store.steampowered.com/dynamicstore/userdata/';
    const CACHE_KEY = 'steamOwnedCache';
    const CACHE_MAX_AGE_MS = 10 * 60 * 1000;

    const BADGES = {
        owned: ['✔ OWNED', '#2e8b3d', 'In your Steam library'],
        library: ['✔ IN LIBRARY', '#3b7dd8', "In your Lestrade's library, but not found in your Steam library"],
        missing: ['✘ NOT OWNED', '#b03030', 'Not in your Steam library'],
        unknown: ['? UNKNOWN', '#777', 'Could not read your Steam library. Log in to store.steampowered.com in this browser and reload.'],
    };

    // Uses the browser's own Steam login. Steam returns an empty list when logged out.
    function fetchOwnedApps() {
        return new Promise((resolve, reject) => {
            GM_xmlhttpRequest({
                method: 'GET',
                url: USERDATA_URL + '?t=' + Date.now(),
                timeout: 20000,
                onload: (res) => {
                    try {
                        resolve(JSON.parse(res.responseText).rgOwnedApps || []);
                    } catch (e) {
                        reject(e);
                    }
                },
                onerror: reject,
                ontimeout: reject,
            });
        });
    }

    async function getOwnedSet() {
        const cached = GM_getValue(CACHE_KEY, null);
        if (cached && Date.now() - cached.time < CACHE_MAX_AGE_MS) return new Set(cached.apps);
        const apps = await fetchOwnedApps();
        if (apps.length) GM_setValue(CACHE_KEY, { time: Date.now(), apps });
        return new Set(apps);
    }

    function getState(link, owned) {
        if (owned.has(Number(link.dataset.appid))) return 'owned';
        // Lestrade's puts this icon right before the title of games in your library there
        const prev = link.previousElementSibling;
        if (prev && prev.matches('i.tli')) return 'library';
        return owned.size ? 'missing' : 'unknown';
    }

    function markLinks(owned) {
        for (const link of document.querySelectorAll('a[data-appid]:not([data-loc-state])')) {
            if (!/^[1-9]\d*$/.test(link.dataset.appid)) continue;
            const state = getState(link, owned);
            const [text, color, title] = BADGES[state];
            link.dataset.locState = state;

            const badge = document.createElement('span');
            badge.textContent = text;
            badge.title = title;
            badge.style.cssText = `display:inline-block;margin-left:6px;padding:1px 6px;border-radius:3px;background:${color};color:#fff;font-size:11px;font-weight:700;line-height:1.4;vertical-align:middle;cursor:help`;
            link.after(badge);
        }
    }

    function addSummary(owned) {
        const heading = document.querySelector('h1.bundle-name');
        const links = [...document.querySelectorAll('.gamelist a[data-loc-state]')];
        if (!heading || !links.length) return;

        const have = links.filter((a) => ['owned', 'library'].includes(a.dataset.locState)).length;
        const summary = document.createElement('div');
        summary.style.cssText = 'margin:6px 0;font-weight:700';
        summary.textContent = owned.size
            ? `You own ${have} of ${links.length} Steam items in this bundle.`
            : `Could not read your Steam library (log in to store.steampowered.com and reload). ${have} of ${links.length} are in your Lestrade's library.`;
        heading.after(summary);
    }

    async function main() {
        let owned = new Set();
        // Don't contact Steam on pages without games
        if (document.querySelector('a[data-appid]')) {
            try {
                owned = await getOwnedSet();
            } catch (e) {
                console.error("[Lestrade's Steam check] could not read Steam library", e);
            }
            markLinks(owned);
            addSummary(owned);
        }
    }

    main();
})();
