class PropertyPricePredictor {
    constructor() {
        this.form = document.getElementById('propertyForm');
        this.predictBtn = document.getElementById('predictBtn');
        this.priceResult = document.getElementById('priceResult');
        this.emptyState = document.getElementById('emptyState');
        this.priceValue = document.getElementById('priceValue');
        this.pricePerSqft = document.getElementById('pricePerSqft');
        this.locationBadge = document.getElementById('locationBadge');
        this.locationSelect = document.getElementById("location");

        this.initEventListeners();
        this.loadLocations();
    }

    initEventListeners() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    async loadLocations() {
        try {
            const response = await fetch("http://127.0.0.1:5000/get_location_names");
            const data = await response.json();
            const locations = data.locations;

            this.locationSelect.innerHTML = '<option value="">Select location</option>';
            locations.sort().forEach(loc => {
                const option = document.createElement("option");
                option.value = loc;
                option.textContent = this.formatLocationName(loc);
                this.locationSelect.appendChild(option);
            });
        } catch (error) {
            console.error("Error loading locations:", error);
            this.showError("Failed to load locations!");
        }
    }

    async handleSubmit(e) {
        e.preventDefault();

        const formData = new FormData(this.form);
        const data = {
            total_sqft: formData.get('sqft'),
            location: formData.get('location'),
            bhk: formData.get('bhk'),
            bath: formData.get('bathroom')
        };

        if (!this.validateFormData(data)) {
            this.showError('Please fill in all fields');
            return;
        }

        this.setLoading(true);

        try {
            const prediction = await this.predictPrice(data);
            console.log("Backend response price:", prediction);
            this.displayResult(prediction, data);
        } catch (error) {
            this.showError('Failed to get prediction. Please try again.');
            console.error('Prediction error:', error);
        } finally {
            this.setLoading(false);
        }
    }

    validateFormData(data) {
        return data.total_sqft && data.location && data.bhk && data.bath;
    }

    async predictPrice(data) {
        const formBody = new URLSearchParams(data);

        const response = await fetch('http://127.0.0.1:5000/predict_house_price', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: formBody
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const result = await response.json();
        return result.estimated_price;
    }

    displayResult(prediction, formData) {
        const formattedPrice = this.formatPrice(Number(prediction));
        const locationName = this.formatLocationName(formData.location);

        this.priceValue.textContent = formattedPrice;
        this.locationBadge.textContent = locationName;

        this.emptyState.classList.add('hidden');
        this.priceResult.classList.remove('hidden');

        this.showSuccess('Price prediction calculated successfully!');
    }

    formatPrice(price) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0,
        }).format(price);
    }

    formatLocationName(locationName) {
        return locationName
            .replace(/_/g, " ")
            .replace(/loc /gi, "")
            .replace(/,/g, ", ")
            .split(" ")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
    }

    setLoading(isLoading) {
        this.predictBtn.disabled = isLoading;
        if (isLoading) {
            this.predictBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Calculating...';
            this.predictBtn.classList.add('loading');
        } else {
            this.predictBtn.innerHTML = '<i class="fas fa-chart-line"></i> Predict Price';
            this.predictBtn.classList.remove('loading');
        }
    }

    showSuccess(message) {
        this.showNotification(message, 'success');
    }

    showError(message) {
        this.showNotification(message, 'error');
    }

    showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;

        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 16px 24px;
                    border-radius: 8px;
                    color: white;
                    font-weight: 500;
                    z-index: 1000;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    animation: slideIn 0.3s ease-out;
                }
                .notification-success {
                    background: #22c55e;
                }
                .notification-error {
                    background: #ef4444;
                }
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 5000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PropertyPricePredictor();
});
