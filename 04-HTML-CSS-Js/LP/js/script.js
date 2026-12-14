'use strict';

const reservationForm = document.querySelector('#reserva-form');
const feedbackMessage = document.querySelector('#form-feedback');

if (reservationForm && feedbackMessage) {
  reservationForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!reservationForm.reportValidity()) return;

    const formData = new FormData(reservationForm);
    const name = String(formData.get('nome') || '').trim();

    // Demonstração: nenhuma informação é enviada ou armazenada.
    feedbackMessage.textContent = `Obrigado, ${name}! O formulário está validado. Para registrar a reserva, ainda é necessário conectar um serviço de backend.`;
    feedbackMessage.hidden = false;
    reservationForm.reset();
  });
}
