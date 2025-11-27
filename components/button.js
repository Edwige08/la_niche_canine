class Button extends HTMLElement {

    connectedCallback() {
        this.style.display = "contents";
        const manualSlot = this.innerHTML;

        this.innerHTML = `
            <button class="btn-yellow leckerli-one-regular">
                ${manualSlot}
            </button>
        `
    }
}

customElements.define('custom-button', Button);