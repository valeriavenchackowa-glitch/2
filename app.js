document.addEventListener('DOMContentLoaded', () => {

    // ---------- Получаем элементы ----------
    const textParagraphs = document.querySelectorAll('.text');
    const contentBlock   = document.querySelector('.content__wrap');
    const fontSelect     = document.querySelector('.settings__form select');
    const fontSizeInput  = document.querySelector('#fontSize');
    const colorInput     = document.querySelector('input[type="color"]');
    const intervalInput  = document.querySelector('input[type="range"]');
    const bgRadios       = document.querySelectorAll('input[name="font-color"]');
    const authBtn        = document.querySelector('.auth__btn');
    const closeBtn       = document.querySelector('.settings__close');
    const settingsPanel  = document.querySelector('.content__settings');
  
    // ---------- Шрифт ----------
    fontSelect.addEventListener('change', () => {
      const fontFamily = fontSelect.value;
      textParagraphs.forEach(p => {
        p.style.fontFamily = `'${fontFamily}', sans-serif`;
      });
    });
  
    // ---------- Размер шрифта ----------
    fontSizeInput.addEventListener('input', () => {
      const size = fontSizeInput.value + 'px';
      textParagraphs.forEach(p => {
        p.style.fontSize = size;
      });
    });
  
    // ---------- Цвет текста ----------
    colorInput.addEventListener('input', () => {
      const color = colorInput.value;
      textParagraphs.forEach(p => {
        p.style.color = color;
      });
    });
  
    // ---------- Межстрочный интервал ----------
    intervalInput.addEventListener('input', () => {
      const lineHeight = intervalInput.value / 100;
      textParagraphs.forEach(p => {
        p.style.lineHeight = lineHeight;
      });
    });
  
    // ---------- Цвет фона читалки ----------
    bgRadios.forEach(radio => {
      radio.addEventListener('change', () => {
        if (!radio.checked) return;
  
        // Берём цвет из CSS-класса родительской плашки (white/bisque/grey/black)
        const label = radio.closest('.settings__background-color-label');
        const colorClass = [...label.classList].find(c => c !== 'settings__background-color-label');
  
        const colors = {
          white:  '#ffffff',
          bisque: 'bisque',
          grey:   'grey',
          black:  '#000000'
        };
  
        // Меняем фон всей страницы — так изменение реально видно
        document.body.style.backgroundColor = colors[colorClass] || '#ffffff';
  
        // Для чёрного фона делаем текст белым, иначе он не виден
        textParagraphs.forEach(p => {
          p.style.color = colorClass === 'black' ? '#ffffff' : colorInput.value;
        });
      });
    });
  
    // ---------- Кнопка «Войти» → всплывающее окно ----------
    function togglePopup() {
      let popup = document.querySelector('.popup');
      if (!popup) {
        popup = document.createElement('div');
        popup.className = 'popup';
        popup.textContent = 'Вы вошли в читалку! Настройки сохранены.';
        popup.style.cssText = `
          position: fixed; inset: 0; z-index: 100;
          display: flex; align-items: center; justify-content: center;
          background: rgba(0,0,0,0.5);
          font-size: 24px; color: #8D39C0; font-family: Verdana, sans-serif;
        `;
        const inner = document.createElement('div');
        inner.textContent = 'Вы вошли в читалку! Настройки сохранены.';
        inner.style.cssText = `
          background: white; padding: 40px 60px; border-radius: 16px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.2); text-align: center;
        `;
        popup.textContent = '';
        popup.appendChild(inner);
        popup.addEventListener('click', () => popup.remove());
        document.body.appendChild(popup);
      } else {
        popup.remove();
      }
    }
  
    authBtn.addEventListener('click', (event) => {
      event.preventDefault();
      togglePopup();
    });
  
    // ---------- Кнопка закрытия панели настроек ----------
    closeBtn.addEventListener('click', () => {
      settingsPanel.style.display =
        settingsPanel.style.display === 'none' ? 'flex' : 'none';
    });
  
  });