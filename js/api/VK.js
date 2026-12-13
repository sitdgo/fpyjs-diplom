/**
 * Класс VK
 * Управляет изображениями из VK. С помощью VK API.
 * С помощью этого класса будет выполняться загрузка изображений из vk.
 * Имеет свойства ACCESS_TOKEN и lastCallback
 * */
class VK {

  // Вставьте сюда свой токен доступа VK API перед запуском
  static ACCESS_TOKEN = 'YOUR_VK_TOKEN';
  static lastCallback;

  /**
   * Получает изображения
   * */
  static get(id = '', callback) {
    this.lastCallback = callback;

    const script = document.createElement('script');
    script.className = 'vk-jsonp-script';
    script.src = 'https://api.vk.com/method/photos.get?owner_id='
      + encodeURIComponent(id)
      + '&album_id=profile&access_token='
      + this.ACCESS_TOKEN
      + '&v=5.131&callback=VK.processData';

    document.body.append(script);
  }

  /**
   * Передаётся в запрос VK API для обработки ответа.
   * Является обработчиком ответа от сервера.
   */
  static processData(result) {
    const script = document.querySelector('.vk-jsonp-script');
    if (script) {
      script.remove();
    }

    if (!result || result.error) {
      alert(result && result.error ? result.error.error_msg : 'Ошибка запроса VK API');
      return;
    }

    const sizeOrder = ['s', 'm', 'o', 'p', 'q', 'r', 'x', 'y', 'z', 'w'];
    const items = result.response && result.response.items ? result.response.items : [];
    const images = items
      .filter((item) => Array.isArray(item.sizes) && item.sizes.length > 0)
      .map((item) => {
        const largest = item.sizes.reduce((best, current) => {
          if (best.width && best.height && current.width && current.height) {
            return current.width * current.height > best.width * best.height ? current : best;
          }
          return sizeOrder.indexOf(current.type) > sizeOrder.indexOf(best.type) ? current : best;
        });
        return largest.url;
      });

    if (typeof this.lastCallback === 'function') {
      this.lastCallback(images);
    }

    this.lastCallback = () => {};
  }
}
