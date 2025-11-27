class Counter extends HTMLElement {


  connectedCallback() {
    this.style.display = 'contents';
    this.counter = parseInt(this.getAttribute('start') || 0);

    this.innerHTML = `
        <div class="flex-row-center gap-1">
            <custom-button-circle class="text-xl" id="btn-min">-</custom-button-circle>

            <span class="text-lg" id="value">${this.counter}</span>
            <custom-button-circle class="text-xl" id="btn-add">+</custom-button-circle>
        </div>
      `

    this.querySelector('#btn-min').addEventListener('click', () => this.decrement());
    this.querySelector('#btn-add').addEventListener('click',() => this.increment());
  }

  decrement() {
    if (this.counter > 0) {

        this.counter -= 1;
        this.updateValue();
    }
  }

  increment() {
    this.counter += 1;
    this.updateValue();
  }

  updateValue() {
    this.querySelector('#value').textContent = this.counter;
  }
}

customElements.define("c-counter", Counter)