async function canviarIdioma(lang, desarPreferencia = false) {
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

    document.documentElement.lang = idioma;
    document.title = traduccions.pageTitle || document.title;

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

window.addEventListener('DOMContentLoaded', () => {
  const selector = document.getElementById('idiomaSelect');
  if (selector) {
    selector.addEventListener('change', (event) => {
      canviarIdioma(event.target.value, true);
    });
  }

  canviarIdioma(window.VirgiliAppsLanguage.getPreferred());
});