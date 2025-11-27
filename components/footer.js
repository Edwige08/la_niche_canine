class Footer extends HTMLElement {

    connectedCallback() {
        this.style.display = "contents";

        this.innerHTML = `
            <footer>
        <section>
            <h2>La Niche Canine</h2>
            <p>123 Rue des Chiens Heureux<br />75000 Paris<br />France</p>
            <p>Téléphone : 01 23 45 67 89<br />Email : contact@lanichecanine.fr</p>
        </section>
        <section>
            <h2>Suivez-nous</h2>
            <ul class="horizontal-list">
                <li><a href="#">Facebook</a></li>
                <li><a href="#">Instagram</a></li>
                <li><a href="#">Twitter</a></li>
            </ul>
        </section>
        <section>
            <h2>Informations</h2>
            <ul>
                <li><a href="#">À propos de nous</a></li>
                <li><a href="#">Conditions générales de vente</a></li>
                <li><a href="#">Politique de confidentialité</a></li>
            </ul>
        </section>
    </footer>
        `
    }
}

customElements.define('custom-footer', Footer);