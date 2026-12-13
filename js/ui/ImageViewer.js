/**
 * Класс ImageViewer
 * Используется для взаимодействием блоком изображений
 * */
class ImageViewer {
  constructor(element) {
    this.element = element;
    this.preview = this.element.querySelector('.image');
    this.imagesList = this.element.querySelector('.images-list .row:first-of-type');
    this.selectAllButton = this.element.querySelector('.select-all');
    this.showUploadedButton = this.element.querySelector('.show-uploaded-files');
    this.sendButton = this.element.querySelector('.send');
    this.registerEvents();
  }

  /**
   * Добавляет следующие обработчики событий:
   * 1. Клик по изображению меняет класс активности у изображения
   * 2. Двойной клик по изображению отображает изображаения в блоке предпросмотра
   * 3. Клик по кнопке выделения всех изображений проверяет у всех ли изображений есть класс активности?
   * Добавляет или удаляет класс активности у всех изображений
   * 4. Клик по кнопке "Посмотреть загруженные файлы" открывает всплывающее окно просмотра загруженных файлов
   * 5. Клик по кнопке "Отправить на диск" открывает всплывающее окно для загрузки файлов
   */
  registerEvents() {
    this.imagesList.addEventListener('dblclick', (event) => {
      if (event.target.tagName === 'IMG') {
        this.preview.src = event.target.src;
      }
    });

    this.imagesList.addEventListener('click', (event) => {
      if (event.target.tagName === 'IMG') {
        event.target.classList.toggle('selected');
        this.checkButtonText();
      }
    });

    this.selectAllButton.addEventListener('click', () => {
      const images = Array.from(this.imagesList.querySelectorAll('img'));
      const hasSelected = images.some((image) => image.classList.contains('selected'));

      images.forEach((image) => {
        if (hasSelected) {
          image.classList.remove('selected');
        } else {
          image.classList.add('selected');
        }
      });

      this.checkButtonText();
    });

    this.showUploadedButton.addEventListener('click', () => {
      const modal = App.getModal('filePreviewer');
      modal.content.innerHTML = '<i class="asterisk loading icon massive"></i>';
      modal.open();

      Yandex.getUploadedFiles((error, data) => {
        if (!error && data) {
          modal.showImages(data);
        } else if (error) {
          modal.content.innerHTML = '';
        }
      });
    });

    this.sendButton.addEventListener('click', () => {
      if (this.sendButton.classList.contains('disabled')) {
        return;
      }
      const modal = App.getModal('fileUploader');
      const selectedImages = Array.from(this.imagesList.querySelectorAll('img.selected'));

      modal.open();
      modal.showImages(selectedImages);
    });
  }

  /**
   * Очищает отрисованные изображения
   */
  clear() {
    this.imagesList.innerHTML = '';
    this.checkButtonText();
  }

  /**
   * Отрисовывает изображения.
   */
  drawImages(images) {
    if (images.length > 0) {
      this.selectAllButton.classList.remove('disabled');
    } else {
      this.selectAllButton.classList.add('disabled');
    }

    const markup = images
      .map((url) => `<div class='four wide column ui medium image-wrapper'><img src='${url}' /></div>`)
      .join('');

    this.imagesList.insertAdjacentHTML('beforeend', markup);
    this.checkButtonText();
  }

  /**
   * Контроллирует кнопки выделения всех изображений и отправки изображений на диск
   */
  checkButtonText() {
    const images = Array.from(this.imagesList.querySelectorAll('img'));

    if (images.length > 0 && images.every((image) => image.classList.contains('selected'))) {
      this.selectAllButton.textContent = 'Снять выделение';
    } else {
      this.selectAllButton.textContent = 'Выбрать всё';
    }

    if (images.some((image) => image.classList.contains('selected'))) {
      this.sendButton.classList.remove('disabled');
    } else {
      this.sendButton.classList.add('disabled');
    }
  }
}
