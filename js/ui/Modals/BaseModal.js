/**
 * Класс BaseModal
 * Используется как базовый класс всплывающего окна
 */
class BaseModal {
  constructor(element) {
    this.modalElement = element;
    this.domElement = element[0] || element;
  }

  /**
   * Открывает всплывающее окно
   */
  open() {
    this.modalElement.modal('show');
  }

  /**
   * Закрывает всплывающее окно
   */
  close() {
    this.modalElement.modal('hide');
  }
}
