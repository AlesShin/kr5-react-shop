export const emptyOrder = {
  name: '', email: '', phone: '', topic: '', comment: '', consent: false,
};

export function validateOrder(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Укажите имя (не менее двух символов).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Введите корректный e-mail.';
  const digits = values.phone.replace(/\D/g, '');
  if (!/^[+\d\s()\-]+$/.test(values.phone.trim()) || !/^(?:[78]\d{10}|\d{10})$/.test(digits)) {
    errors.phone = 'Введите российский номер из 10 или 11 цифр.';
  }
  if (!values.topic.trim()) errors.topic = 'Выберите тему заявки.';
  if (values.comment.trim().length < 5) errors.comment = 'Добавьте комментарий (не менее пяти символов).';
  if (!values.consent) errors.consent = 'Подтвердите согласие.';
  return errors;
}
