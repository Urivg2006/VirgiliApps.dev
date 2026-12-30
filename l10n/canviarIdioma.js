let solicitudIdioma = 0;

async function canviarIdioma(lang, desarPreferencia = false) {
  const solicitudActual = ++solicitudIdioma;
  try {
    const idioma = desarPreferencia
      ? window.VirgiliAppsLanguage.setPreferred(lang)
      : lang;
    const fitxer = {
      ca: 'web_ca',
      es: 'web_es',
      en: 'web_en'
    }[idioma];
    if (!fitxer) {
      throw new RangeError(`Idioma no admès: ${idioma}`);
    }

    const resposta = await fetch(`./l10n/${fitxer}.json`);
    if (!resposta.ok) {
      throw new Error('No s\'ha pogut carregar el fitxer de traducció');
    }

    const traduccions = await resposta.json();
    if (solicitudActual !== solicitudIdioma) {
      return;
    }

    document.documentElement.lang = idioma;
    const titleElement = document.querySelector('title[data-i18n]');
    if (titleElement) {
      const titleKey = titleElement.getAttribute('data-i18n');
      if (traduccions[titleKey]) {
        titleElement.textContent = traduccions[titleKey];
        document.title = traduccions[titleKey];
      }
    }

    document.querySelectorAll('[data-i18n]').forEach(element => {
      const clau = element.getAttribute('data-i18n');
      if (traduccions[clau]) {
        element.textContent = traduccions[clau];
      }
    });

    const selector = document.getElementById('idiomaSelect');
    if (selector) {
      selector.value = idioma;
    }
  } catch (error) {
    console.error('Error carregant les traduccions:', error);
  }
}

window.addEventListener('message', (event) => {
  const frame = document.querySelector('iframe[src="header.html"]');
  const origenLocal = window.location.protocol === 'file:' && event.origin === 'null';
  if (
    !frame
    || (event.origin !== window.location.origin && !origenLocal)
    || event.source !== frame.contentWindow
  ) {
    return;
  }

  const message = event.data;
  if (message && message.type === 'language-change') {
    canviarIdioma(message.language, true);
  } else if (message && message.type === 'header-height') {
    const height = Number(message.height);
    if (Number.isFinite(height) && height > 0) {
      frame.style.height = `${Math.min(Math.max(Math.ceil(height), 56), 400)}px`;
    }
  }
});

window.addEventListener('DOMContentLoaded', () => {
  const selector = document.getElementById('idiomaSelect');
  if (selector) {
    selector.addEventListener('change', (event) => {
      const idioma = event.target.value;
      canviarIdioma(idioma, true);

      if (window.parent !== window) {
        const targetOrigin = window.location.protocol === 'file:'
          ? '*'
          : window.location.origin;
        window.parent.postMessage(
          { type: 'language-change', language: idioma },
          targetOrigin
        );
      }
    });
  }

  canviarIdioma(window.VirgiliAppsLanguage.getPreferred());
});