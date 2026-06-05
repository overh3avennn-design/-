(function () {
  'use strict';

  const header = document.getElementById('header');
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const bookingForm = document.getElementById('bookingForm');
  const successModal = document.getElementById('successModal');
  const closeModal = document.getElementById('closeModal');
  const serviceSelect = document.getElementById('service');
  const dateInput = document.getElementById('date');

  // Header scroll effect
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  burger?.addEventListener('click', () => {
    burger.classList.toggle('is-active');
    nav.classList.toggle('is-open');
    document.body.style.overflow = nav.classList.contains('is-open') ? 'hidden' : '';
  });

  nav?.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', () => {
      burger?.classList.remove('is-active');
      nav?.classList.remove('is-open');
      document.body.style.overflow = '';
    });
  });

  // Min date for booking (today) и ограничение на 2 месяца
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  
  if (dateInput) {
    dateInput.min = `${yyyy}-${mm}-${dd}`;
    dateInput.value = `${yyyy}-${mm}-${dd}`;
    
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 2);
    const maxYyyy = maxDate.getFullYear();
    const maxMm = String(maxDate.getMonth() + 1).padStart(2, '0');
    const maxDd = String(maxDate.getDate()).padStart(2, '0');
    dateInput.max = `${maxYyyy}-${maxMm}-${maxDd}`;
  }
  // Phone mask (полностью рабочий)
  const phoneInput = document.getElementById('phone');
  
  if (phoneInput) {
    function applyPhoneMask(input) {
      // Сохраняем позицию курсора
      let cursorPos = input.selectionStart;
      let oldValue = input.value;
      
      // Удаляем всё кроме цифр
      let numbers = input.value.replace(/\D/g, '');
      
      // Ограничиваем 11 цифрами
      if (numbers.length > 11) numbers = numbers.slice(0, 11);
      
      // Форматируем
      let formatted = '';
      if (numbers.length > 0) {
        // Первая цифра всегда 7
        let firstDigit = numbers[0];
        if (firstDigit === '8') firstDigit = '7';
        if (firstDigit !== '7') firstDigit = '7';
        
        formatted = '+7';
        
        // Добавляем остальные цифры с маской
        if (numbers.length > 1) {
          let remaining = numbers.slice(1);
          formatted += ' (' + remaining.slice(0, 3);
          if (remaining.length >= 3) formatted += ') ' + remaining.slice(3, 6);
          if (remaining.length >= 6) formatted += '-' + remaining.slice(6, 8);
          if (remaining.length >= 8) formatted += '-' + remaining.slice(8, 10);
        }
      }
        // Name validation - только буквы, пробелы и дефисы
  const nameInput = document.getElementById('name');
  
  if (nameInput) {
    nameInput.addEventListener('input', function(e) {
      let value = this.value;
      let cleaned = value.replace(/[^a-zA-Zа-яА-ЯёЁ\s-]/g, '');
      cleaned = cleaned.replace(/\s+/g, ' ');
      if (cleaned.startsWith(' ') || cleaned.startsWith('-')) {
        cleaned = cleaned.slice(1);
      }
      if (cleaned !== value) {
        this.value = cleaned;
      }
    });
    
    nameInput.addEventListener('beforeinput', function(e) {
      if (e.inputType === 'insertFromPaste') {
        let pasted = e.data || '';
        let cleaned = pasted.replace(/[^a-zA-Zа-яА-ЯёЁ\s-]/g, '');
        if (cleaned !== pasted) {
          e.preventDefault();
          const start = this.selectionStart;
          const end = this.selectionEnd;
          const newValue = this.value.slice(0, start) + cleaned + this.value.slice(end);
          this.value = newValue;
          this.setSelectionRange(start + cleaned.length, start + cleaned.length);
        }
      }
    });
  }
      input.value = formatted;
      
      // Восстанавливаем позицию курсора
      let diff = formatted.length - oldValue.length;
      let newCursorPos = cursorPos + diff;
      if (newCursorPos < 0) newCursorPos = 0;
      if (newCursorPos > formatted.length) newCursorPos = formatted.length;
      
      input.setSelectionRange(newCursorPos, newCursorPos);
    }
    
    // Обработка ввода
    phoneInput.addEventListener('input', function(e) {
      applyPhoneMask(this);
    });
    
    // Обработка Backspace и Delete
    phoneInput.addEventListener('keydown', function(e) {
      const key = e.key;
      const cursorPos = this.selectionStart;
      const cursorEnd = this.selectionEnd;
      const value = this.value;
      const hasSelection = cursorPos !== cursorEnd;
      
      // Backspace - удаляем символ слева
      if (key === 'Backspace') {
        if (hasSelection) {
          // Если выделен текст, удаляем его
          e.preventDefault();
          let newValue = value.slice(0, cursorPos) + value.slice(cursorEnd);
          // Удаляем все не-цифры из выделенной части
          let numbers = newValue.replace(/\D/g, '');
          let oldNumbers = value.replace(/\D/g, '');
          if (numbers.length < oldNumbers.length) {
            this.value = newValue;
            this.setSelectionRange(cursorPos, cursorPos);
            this.dispatchEvent(new Event('input', { bubbles: true }));
          }
        } else if (cursorPos > 0) {
          // Идём назад до первой цифры
          let newPos = cursorPos - 1;
          while (newPos >= 0 && ' ()-+'.includes(value[newPos])) {
            newPos--;
          }
          if (newPos >= 0) {
            e.preventDefault();
            let newValue = value.slice(0, newPos) + value.slice(cursorPos);
            this.value = newValue;
            this.setSelectionRange(newPos, newPos);
            this.dispatchEvent(new Event('input', { bubbles: true }));
          }
        }
      }
      
      // Delete - удаляем символ справа
      if (key === 'Delete') {
        if (hasSelection) {
          e.preventDefault();
          let newValue = value.slice(0, cursorPos) + value.slice(cursorEnd);
          this.value = newValue;
          this.setSelectionRange(cursorPos, cursorPos);
          this.dispatchEvent(new Event('input', { bubbles: true }));
        } else if (cursorPos < value.length) {
          let newPos = cursorPos;
          while (newPos < value.length && ' ()-+'.includes(value[newPos])) {
            newPos++;
          }
          if (newPos < value.length) {
            e.preventDefault();
            let newValue = value.slice(0, cursorPos) + value.slice(newPos + 1);
            this.value = newValue;
            this.setSelectionRange(cursorPos, cursorPos);
            this.dispatchEvent(new Event('input', { bubbles: true }));
          }
        }
      }
    });
    
    // При фокусе: если пусто, показываем +7
    phoneInput.addEventListener('focus', function() {
      if (this.value === '') {
        this.value = '+7';
        this.setSelectionRange(2, 2);
      }
    });
    
    // При потере фокуса: если только +7, очищаем
    phoneInput.addEventListener('blur', function() {
      if (this.value === '+7') {
        this.value = '';
      }
    });
  }
  // Book from service cards
  document.querySelectorAll('.book-service').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.service-card');
      const service = card?.dataset.service;
      if (service && serviceSelect) {
        serviceSelect.value = service;
      }
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('name')?.focus();
    });
  });

  // Form submit
  const STORAGE_KEY = 'barbershop_bookings';

  bookingForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
        
    // Проверка имени
    const name = document.getElementById('name')?.value.trim();
    const nameRegex = /^[a-zA-Zа-яА-ЯёЁ\s-]{2,50}$/;
    if (!name || !nameRegex.test(name)) {
      alert('Введите корректное имя (только буквы, от 2 до 50 символов)');
      document.getElementById('name')?.focus();
      return;
    }
    
    // Проверка телефона
    const phoneInput = document.getElementById('phone');
    const phone = phoneInput?.value.replace(/\D/g, '');
    if (!phone || phone.length !== 11) {
      alert('Введите полный номер телефона (10 цифр после +7)');
      phoneInput?.focus();
      return;
    }

    const formData = new FormData(bookingForm);
    const booking = {
      id: Date.now(),
      name: formData.get('name'),
      phone: formData.get('phone'),
      service: formData.get('service'),
      master: formData.get('master') || 'Любой',
      date: formData.get('date'),
      time: formData.get('time'),
      comment: formData.get('comment') || '',
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      existing.push(booking);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    } catch (_) {
      /* ignore storage errors */
    }

        try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      existing.push(booking);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    } catch (_) {}
    // ========== ОТПРАВКА В TELEGRAM ЧЕРЕЗ ПРОКСИ ==========
    const BOT_TOKEN = '8733039395:AAEmuZIT9u6ktGKJj4HvvYGF5ktSjnlUUGc';
    const CHAT_ID = '1463717395';
    
    const message = `📝 НОВАЯ ЗАЯВКА!
    
👤 Имя: ${booking.name}
📞 Телефон: ${booking.phone}
✂️ Услуга: ${booking.service}
💇 Мастер: ${booking.master}
📅 Дата: ${booking.date}
⏰ Время: ${booking.time}
💬 Комментарий: ${booking.comment || 'Нет'}`;
    
    // ВАШ URL из Cloudflare Workers
    const YOUR_WORKER_URL = 'https://my-telegram-proxy.overh3avennn.workers.dev';
    const telegramUrl = `${YOUR_WORKER_URL}/bot${BOT_TOKEN}/sendMessage`;
    
    try {
      const response = await fetch(telegramUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          disable_web_page_preview: true
        })
      });
      
      if (response.ok) {
        console.log('✅ Уведомление отправлено в Telegram');
      } else {
        console.log('❌ Ошибка:', await response.text());
      }
    } catch (err) {
      console.error('❌ Ошибка отправки в Telegram:', err);
    }
    // ========== КОНЕЦ ОТПРАВКИ ==========
  

    bookingForm.reset();
    if (dateInput) {
      dateInput.value = `${yyyy}-${mm}-${dd}`;
    }

    openModal();

    

    bookingForm.reset();
    if (dateInput) {
      dateInput.value = `${yyyy}-${mm}-${dd}`;
    }

    openModal();
  });

  function openModal() {
    successModal?.classList.add('is-open');
    successModal?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function hideModal() {
    successModal?.classList.remove('is-open');
    successModal?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  closeModal?.addEventListener('click', hideModal);
  successModal?.querySelector('.modal__backdrop')?.addEventListener('click', hideModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideModal();
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll(
    '.section-head, .service-card, .master-card, .gallery__item, .about__text, .booking__info, .booking-form'
  );

  revealEls.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
})();
