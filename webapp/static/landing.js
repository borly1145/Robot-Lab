(function () {
  'use strict';

  const IPV4 = /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;
  const STORAGE_KEY = 'asmagic.ip';
  const NOTICE_KEY = 'asmagic.notice';

  const form = document.getElementById('ipForm');
  const input = document.getElementById('ipInput');
  const errorEl = document.getElementById('ipError');
  const notice = document.getElementById('landingNotice');

  function isAddress(value) {
    return IPV4.test(value) || value === 'usb' || value.startsWith('usb:');
  }

  function setError(message) {
    errorEl.textContent = message || '';
  }

  try {
    const last = localStorage.getItem(STORAGE_KEY);
    if (last && isAddress(last)) {
      input.value = last;
    }
    const stopped = sessionStorage.getItem(NOTICE_KEY);
    if (stopped) {
      notice.textContent = stopped;
      notice.hidden = false;
      sessionStorage.removeItem(NOTICE_KEY);
      window.setTimeout(function () {
        notice.hidden = true;
      }, 5000);
    }
  } catch (err) {
    /* storage can be unavailable; the page still works */
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) {
      setError('请输入 iPhone 的 IP 地址');
      input.focus();
      return;
    }
    if (!isAddress(value)) {
      setError('IP 地址格式不正确，例如 192.168.1.100');
      input.focus();
      input.select();
      return;
    }
    setError('');
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (err) {
      /* ignore */
    }
    window.location.href = '/dashboard?ip=' + encodeURIComponent(value);
  });

  input.addEventListener('input', function () {
    if (errorEl.textContent) {
      setError('');
    }
  });

  input.focus();
})();
