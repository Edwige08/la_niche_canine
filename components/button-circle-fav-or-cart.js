class ButtonCircleFavOrCart extends HTMLElement {
    connectedCallback() {
        this.style.display = "contents";
        const variant = this.getAttribute('variant') || '';
        const mycolor = this.getAttribute('mycolor') || '';
        const manualSlot = this.innerHTML;

        if (variant === 'fav') {
            this.innerHTML = `
                <div class="circle pink-bg">
                    <i class="ph ph-heart text-lg"></i>
                </div>
            `
        } else if (variant === 'cart') {
            this.innerHTML = `
                <div class="circle yellow-bg">
                    <i class="ph ph-basket text-lg"></i>
                </div>`
        }
    }
}

customElements.define('custom-button-circle2', ButtonCircleFavOrCart);