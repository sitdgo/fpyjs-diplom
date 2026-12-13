/**
 * Класс FileUploaderModal
 * Используется как всплывающее окно для загрузки изображений
 */
class FileUploaderModal extends BaseModal {
  constructor(element) {
    super(element);
    this.content = this.domElement.querySelector('.content');
    this.imageContainers = this.content.getElementsByClassName('image-preview-container');
    this.registerEvents();
  }

  /**
   * Добавляет следующие обработчики событий:
   * 1. Клик по крестику на всплывающем окне, закрывает его
   * 2. Клик по кнопке "Закрыть" на всплывающем окне, закрывает его
   * 3. Клик по кнопке "Отправить все файлы" на всплывающем окне, вызывает метод sendAllImages
   * 4. Клик по кнопке загрузке по контроллерам изображения:
   * убирает ошибку, если клик был по полю вода
   * отправляет одно изображение, если клик был по кнопке отправки
   */
  registerEvents() {
    const closeIcon = this.domElement.querySelector('.header i');
    const closeButton = this.domElement.querySelector('.close.button');
    const sendAllButton = this.domElement.querySelector('.send-all.button');

    closeIcon.addEventListener('click', () => {
      this.close();
    });

    closeButton.addEventListener('click', () => {
      this.close();
    });

    sendAllButton.addEventListener('click', () => {
      this.sendAllImages();
    });

    this.content.addEventListener('click', (event) => {
      const uploadButton = event.target.closest('button');
      if (uploadButton) {
        const container = uploadButton.closest('.image-preview-container');
        if (container) {
          this.sendImage(container);
        }
        return;
      }

      const inputWrapper = event.target.closest('.input');
      if (inputWrapper) {
        inputWrapper.classList.remove('error');
      }
    });
  }

  /**
   * Отображает все полученные изображения в теле всплывающего окна
   */
  showImages(images) {
    const markup = Array.from(images)
      .reverse()
      .map((item) => this.getImageHTML(item))
      .join('');

    this.content.innerHTML = markup;
  }

  /**
   * Формирует HTML разметку с изображением, полем ввода для имени файла и кнопкной загрузки
   */
  getImageHTML(item) {
    const src = typeof item === 'string' ? item : item.src;

    return `
      <div class="image-preview-container">
        <img src='${src}' />
        <div class="ui action input">
          <input type="text" placeholder="Путь к файлу">
          <button class="ui button"><i class="upload icon"></i></button>
        </div>
      </div>
    `;
  }

  /**
   * Отправляет все изображения в облако
   */
  sendAllImages() {
    Array.from(this.imageContainers).forEach((container) => {
      this.sendImage(container);
    });
  }

  /**
   * Валидирует изображение и отправляет его на сервер
   */
  sendImage(imageContainer) {
    const inputWrapper = imageContainer.querySelector('.input');
    if (inputWrapper.classList.contains('disabled')) {
      return;
    }

    const input = inputWrapper.querySelector('input');
    const filePath = input.value.trim();

    if (!filePath) {
      inputWrapper.classList.add('error');
      return;
    }

    inputWrapper.classList.add('disabled');
    const imageUrl = imageContainer.querySelector('img').src;

    Yandex.uploadFile(filePath, imageUrl, (error) => {
      if (error) {
        alert(error.message || 'Ошибка загрузки файла');
        inputWrapper.classList.remove('disabled');
        return;
      }

      imageContainer.remove();
      if (this.imageContainers.length === 0) {
        this.close();
      }
    });
  }
}
