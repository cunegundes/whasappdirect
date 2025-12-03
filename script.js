document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('whatsapp-form');
    const phoneInput = document.getElementById('phone-number');
    const countrySelect = document.getElementById('country-code');

    // Auto-format phone number as user types (Simple mask for Brazil)
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        const country = countrySelect.value;

        // Apply specific mask for Brazil
        if (country === '55') {
            if (value.length > 11) value = value.slice(0, 11);

            // Mask: (XX) XXXXX-XXXX for 11 digits, (XX) XXXX-XXXX for 10 digits
            if (value.length > 2) {
                value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
            }
            if (value.length > 7) {
                // If we have 11 digits (2 DDD + 9 number), dash goes before last 4
                // If we have 10 digits (2 DDD + 8 number), dash goes before last 4
                // Logic:
                // 10 digits: (11) 1234-5678 (dash at index 9)
                // 11 digits: (11) 91234-5678 (dash at index 10)

                // We need to check the raw length to decide where to put the dash
                // But here 'value' is already formatted with parens and space.
                // Let's use the raw numbers length.
                const rawLength = e.target.value.replace(/\D/g, '').length;

                if (rawLength === 11) {
                    value = `${value.slice(0, 10)}-${value.slice(10)}`;
                } else {
                    value = `${value.slice(0, 9)}-${value.slice(9)}`;
                }
            }
        }

        e.target.value = value;
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const countryCode = countrySelect.value;
        let phoneNumber = phoneInput.value.replace(/\D/g, '');

        if (!phoneNumber) {
            alert('Por favor, digite um número de telefone válido.');
            phoneInput.focus();
            return;
        }

        // Basic validation
        if (countryCode === '55' && phoneNumber.length < 10) {
            alert('Por favor, digite um número de telefone válido com DDD.');
            phoneInput.focus();
            return;
        }

        // Construct URL
        const whatsappUrl = `https://wa.me/${countryCode}${phoneNumber}`;

        // Open in new tab
        window.open(whatsappUrl, '_blank');
    });
});
