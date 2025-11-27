class Card extends HTMLElement {

  connectedCallback() {
    this.style.display = 'contents';
    const manualSlotContent = this.innerHTML;

    this.innerHTML = `
      <article class="card flow ">
        ${manualSlotContent}
      </article>
    `
  }
}

customElements.define("custom-card", Card);