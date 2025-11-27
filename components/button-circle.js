class ButtonCircle extends HTMLElement {
    connectedCallback() {
        this.style.display = "contents";
        const variant = this.getAttribute('variant') || '';
        const mycolor = this.getAttribute('mycolor') || '';
        const manualSlot = this.innerHTML;

            this.innerHTML = `
                <div class="circle yellow-bg">
                    ${manualSlot}
                </div>
            `
    }
}

customElements.define('custom-button-circle', ButtonCircle);