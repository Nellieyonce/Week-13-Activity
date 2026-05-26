document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const form = document.getElementById('atelierForm');
    const successPanel = document.getElementById('registrySuccess');
    const displayEcho = document.getElementById('receiptEcho');

    if (form) {
        form.addEventListener('submit', (event) => {
            // Check form validity states according to criteria rules
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                // Form passes logic evaluation criteria successfully
                event.preventDefault();

                const nameEntry = document.getElementById('clientName').value.trim();
                const mailEntry = document.getElementById('clientEmail').value.trim();

                // Suppress input elements safely out of modal focus view
                form.classList.add('d-none');

                // Generate rich validation success logs for user feedback
                displayEcho.innerHTML = `
                    <strong>Trace Reference:</strong> REG-${Math.floor(1000 + Math.random() * 9000)}<br>
                    <strong>Registrant Alias:</strong> ${nameEntry}<br>
                    <strong>Secure Node Address:</strong> ${mailEntry}
                `;

                // Unhide localized success message block container panel
                successPanel.classList.remove('d-none');
            }

            // Apply standard validation styles feedback classes instantly
            form.classList.add('was-validated');
        }, false);
    }

    // Reset workflow states safely if the modal object gets completely hidden by action loops
    const atelierModal = document.getElementById('atelierModal');
    if (atelierModal) {
        atelierModal.addEventListener('hidden.bs.modal', () => {
            if (form && successPanel) {
                form.reset();
                form.classList.remove('was-validated');
                form.classList.remove('d-none');
                successPanel.classList.add('d-none');
                displayEcho.innerHTML = '';
            }
        });
    }
});