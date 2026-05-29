// ==UserScript==
// @name         Open Spotify links in app
// @namespace    local.spotify
// @version      1.1.0
// @description  Redirect open.spotify.com and play.spotify.com links to spotify:// so the Spotify app opens instead of the web player (desktop and iOS Safari).
// @inject-into  auto
// @author       You
// @match        https://open.spotify.com/*
// @match        http://open.spotify.com/*
// @match        https://play.spotify.com/*
// @match        http://play.spotify.com/*
// @match        *://*/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
  'use strict';

  const SPOTIFY_HOSTS = new Set(['open.spotify.com', 'play.spotify.com']);
  const IS_IOS =
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function shouldSkipPath(pathname) {
    return (
      pathname.startsWith('/embed') ||
      pathname.startsWith('/log/')
    );
  }

  /** @param {string} urlString */
  function httpToSpotifyProtocol(urlString) {
    let url;
    try {
      url = new URL(urlString);
    } catch {
      return null;
    }

    if (!SPOTIFY_HOSTS.has(url.hostname)) {
      return null;
    }
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      return null;
    }
    if (shouldSkipPath(url.pathname)) {
      return null;
    }

    const path = url.pathname.replace(/^\//, '');
    return `spotify://${path}${url.search}${url.hash}`;
  }

  function openInSpotifyApp(uri) {
    if (IS_IOS) {
      const link = document.createElement('a');
      link.href = uri;
      link.style.display = 'none';
      (document.documentElement || document.body).appendChild(link);
      link.click();
      link.remove();
      return;
    }
    window.location.replace(uri);
  }

  function closeTabSoon() {
    if (IS_IOS) {
      return;
    }
    window.setTimeout(function () {
      try {
        window.open('', '_self');
        window.close();
      } catch (_) {
        /* tab may not be closable */
      }
    }, 500);
  }

  function redirectCurrentPage() {
    if (window.top !== window.self) {
      return;
    }

    const uri = httpToSpotifyProtocol(window.location.href);
    if (!uri) {
      return;
    }

    openInSpotifyApp(uri);
    closeTabSoon();
  }

  function interceptClicks() {
    document.addEventListener(
      'click',
      function (event) {
        if (event.button !== 0) {
          return;
        }
        if (event.defaultPrevented) {
          return;
        }
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
          return;
        }

        const anchor = event.target.closest('a[href]');
        if (!anchor) {
          return;
        }

        const uri = httpToSpotifyProtocol(anchor.href);
        if (!uri) {
          return;
        }

        event.preventDefault();
        event.stopPropagation();

        if (anchor.target === '_blank' && !IS_IOS) {
          window.open(uri, '_blank');
          return;
        }

        openInSpotifyApp(uri);
      },
      true
    );
  }

  if (SPOTIFY_HOSTS.has(window.location.hostname)) {
    redirectCurrentPage();
  } else if (document.documentElement) {
    interceptClicks();
  } else {
    document.addEventListener('DOMContentLoaded', interceptClicks, { once: true });
  }
})();
