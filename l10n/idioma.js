(() => {
  const idiomesAdmesos = ['ca', 'es', 'en'];
  const clauPreferencia = 'idiomaPreferit';

  function normalitzarIdioma(idioma) {
    if (typeof idioma !== 'string') {
      return null;
    }

    let codi = idioma.trim().toLowerCase();
    if (codi.indexOf('web_') === 0) {
      codi = codi.substring(4);
    }
    codi = codi.replace(/_/g, '-').split('-')[0];

    return idiomesAdmesos.indexOf(codi) !== -1 ? codi : null;
  }

  function detectarIdiomaNavegador() {
    const idiomes = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language];

    for (const idioma of idiomes) {
      const codi = normalitzarIdioma(idioma);
      if (codi) {
        return codi;
      }
    }

    return 'ca';
  }

  window.VirgiliAppsLanguage = {
    getPreferred() {
      return normalitzarIdioma(localStorage.getItem(clauPreferencia))
        || detectarIdiomaNavegador();
    },
    setPreferred(idioma) {
      const codi = normalitzarIdioma(idioma);
      if (!codi) {
        throw new RangeError(`Idioma no admès: ${idioma}`);
      }

      localStorage.setItem(clauPreferencia, codi);
      return codi;
    }
  };
})();
