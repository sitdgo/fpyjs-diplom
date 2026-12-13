/**
 * Класс SearchBlock
 * Используется для взаимодействием со строкой ввода и поиска изображений
 * */
class SearchBlock {
  constructor(element) {
    this.element = element;
    this.registerEvents();
  }

  /**
   * Выполняет подписку на кнопки "Заменить" и "Добавить"
   * Клик по кнопкам выполняет запрос на получение изображений и отрисовывает их,
   * только клик по кнопке "Заменить" перед отрисовкой очищает все отрисованные ранее изображения
   */
  registerEvents() {
    const input = this.element.querySelector('input');

    this.element.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button || (!button.classList.contains('replace') && !button.classList.contains('add'))) {
        return;
      }

      const userId = input.value.trim();
      if (!userId) {
        return;
      }

      VK.get(userId, (images) => {
        if (button.classList.contains('replace')) {
          App.imageViewer.clear();
        }
        App.imageViewer.drawImages(images);
      });
    });
  }
}
