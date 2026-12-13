/**
 * Основная функция для совершения запросов по Yandex API.
 * */
const createRequest = (options = {}) => {
  const xhr = new XMLHttpRequest();
  let requestUrl = options.url || '';

  if (options.data) {
    const query = new URLSearchParams(options.data).toString();
    if (query) {
      requestUrl += (requestUrl.includes('?') ? '&' : '?') + query;
    }
  }

  xhr.addEventListener('load', () => {
    if (!options.callback) {
      return;
    }

    if (xhr.status >= 200 && xhr.status < 300) {
      options.callback(null, xhr.response);
    } else {
      options.callback(new Error(xhr.statusText || 'HTTP ' + xhr.status), xhr.response);
    }
  });

  xhr.addEventListener('error', () => {
    if (options.callback) {
      options.callback(new Error('Network error'), null);
    }
  });

  try {
    xhr.open(options.method, requestUrl);
    xhr.responseType = 'json';

    if (options.headers) {
      for (const key in options.headers) {
        xhr.setRequestHeader(key, options.headers[key]);
      }
    }

    xhr.send();
  } catch (err) {
    console.error(err);
    if (options.callback) {
      options.callback(err, null);
    }
  }
};
