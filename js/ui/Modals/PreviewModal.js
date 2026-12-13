/**
 * Класс PreviewModal
 * Используется как обозреватель загруженный файлов в облако
 */
class PreviewModal extends BaseModal {
  constructor(element) {
    super(element);
    this.content = this.domElement.querySelector('.content');
    this.registerEvents();
  }

  /**
   * Добавляет следующие обработчики событий:
   * 1. Клик по крестику на всплывающем окне, закрывает его
   * 2. Клик по контроллерам изображения:
   * Отправляет запрос на удаление изображения, если клик был на кнопке delete
   * Скачивает изображение, если клик был на кнопке download
   */
  registerEvents() {
    const closeIcon = this.domElement.querySelector('.header i');

    closeIcon.addEventListener('click', () => {
      this.close();
    });

    this.content.addEventListener('click', (event) => {
      const deleteButton = event.target.closest('.delete');
      if (deleteButton) {
        if (deleteButton.classList.contains('disabled')) {
          return;
        }
        const icon = deleteButton.querySelector('i');
        icon.className = 'icon spinner loading';
        deleteButton.classList.add('disabled');

        Yandex.removeFile(deleteButton.dataset.path, (error, response) => {
          if (!error && response === null) {
            const container = deleteButton.closest('.image-preview-container');
            if (container) {
              container.remove();
            }
          } else {
            icon.className = 'trash icon';
            deleteButton.classList.remove('disabled');
          }
        });
      }

      const downloadButton = event.target.closest('.download');
      if (downloadButton) {
        Yandex.downloadFileByUrl(downloadButton.dataset.file);
      }
    });
  }

  /**
   * Отрисовывает изображения в блоке всплывающего окна
   */
  showImages(data) {
    const items = Array.isArray(data) ? [...data] : (data && data.items ? [...data.items] : []);
    const markup = items
      .reverse()
      .map((item) => this.getImageInfo(item))
      .join('');

    this.content.innerHTML = markup;
  }

  /**
   * Форматирует дату в формате 2021-12-30T20:40:02+00:00(строка)
   * в формат «30 декабря 2021 г. в 23:40» (учитывая временной пояс)
   * */
  formatDate(date) {
    const dateObj = new Date(date);
    const months = [
      'января',
      'февраля',
      'марта',
      'апреля',
      'мая',
      'июня',
      'июля',
      'августа',
      'сентября',
      'октября',
      'ноября',
      'декабря'
    ];
    const day = dateObj.getDate();
    const month = months[dateObj.getMonth()];
    const year = dateObj.getFullYear();
    const hours = String(dateObj.getHours()).padStart(2, '0');
    const minutes = String(dateObj.getMinutes()).padStart(2, '0');

    return `${day} ${month} ${year} г. в ${hours}:${minutes}`;
  }

  /**
   * Возвращает разметку из изображения, таблицы с описанием данных изображения и кнопок контроллеров (удаления и скачивания)
   */
  getImageInfo(item) {
    const imageSrc = item.file || item.preview || '';
    const created = this.formatDate(item.created);
    const sizeKb = (item.size / 1024).toFixed(1);

    return `
      <div class="image-preview-container">
        <img src='${imageSrc}' />
        <table class="ui celled table">
        <thead>
          <tr><th>Имя</th><th>Создано</th><th>Размер</th></tr>
        </thead>
        <tbody>
          <tr><td>${item.name}</td><td>${created}</td><td>${sizeKb}Кб</td></tr>
        </tbody>
        </table>
        <div class="buttons-wrapper">
          <button class="ui labeled icon red basic button delete" data-path='${item.path}'>
            Удалить
            <i class="trash icon"></i>
          </button>
          <button class="ui labeled icon violet basic button download" data-file='${item.file || ''}'>
            Скачать
            <i class="download icon"></i>
          </button>
        </div>
      </div>
    `;
  }
}
