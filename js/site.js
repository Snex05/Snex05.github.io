if (window.lucide) lucide.createIcons();


        const translations = window.translations;
        const themeButton = document.getElementById('theme-toggle');
        const themeLabel = themeButton.querySelector('span');
        let currentLanguage = 'th';

        function applyLanguage(language) {
            currentLanguage = language;
            document.documentElement.lang = language;
            document.title = translations[language]['page.title'];

            document.querySelectorAll('[data-i18n]').forEach(element => {
                element.textContent = translations[language][element.dataset.i18n];
            });
            document.querySelectorAll('[data-i18n-html]').forEach(element => {
                element.innerHTML = translations[language][element.dataset.i18nHtml];
            });
            document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
                element.setAttribute('aria-label', translations[language][element.dataset.i18nAriaLabel]);
            });
            document.querySelectorAll('[data-i18n-alt]').forEach(element => {
                element.setAttribute('alt', translations[language][element.dataset.i18nAlt]);
            });
            document.querySelectorAll('[data-set-language]').forEach(button => {
                button.setAttribute('aria-pressed', String(button.dataset.setLanguage === language));
            });
            themeLabel.textContent = translations[language][document.body.dataset.theme === 'light' ? 'theme.dark' : 'theme.light'];
        }

        function applyTheme(theme) {
            document.body.dataset.theme = theme;
            themeLabel.textContent = translations[currentLanguage][theme === 'light' ? 'theme.dark' : 'theme.light'];
        }

        document.querySelectorAll('[data-set-language]').forEach(button => {
            button.addEventListener('click', () => applyLanguage(button.dataset.setLanguage));
        });
        applyLanguage(currentLanguage);
        applyTheme('light');
        themeButton.addEventListener('click', () =>
            applyTheme(document.body.dataset.theme === 'light' ? 'dark' : 'light')
        );
