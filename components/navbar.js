class Navbar extends HTMLElement {

    connectedCallback() {
        this.style.display = "contents";

        this.innerHTML = `
            <nav>
            <a href="/">
                <img src="/assets/logo.png" alt="Logo La Niche Canine" />
            </a>
            <ul class="horizontal-list">
                <li>
                    <a class="flex-col-center leckerli-one-regular" href="#">
                        <i class="ph ph-user text-lg"></i>
                        <p>
                            Mon compte
                        </p>
                    </a>
                </li>
                <li>
                    <a class="flex-col-center leckerli-one-regular" href="/basket.html">
                        <i class="ph ph-basket text-lg"></i>
                        <p>
                            Mon panier
                        </p>
                    </a>
                </li>
                <li>
                    <a class="flex-col-center leckerli-one-regular" href="#">
                        <i class="ph ph-heart text-lg"></i>
                        <p>
                            Mes favoris
                        </p>
                    </a>
                </li>
            </ul>
        </nav>
        `
    }
}

customElements.define('custom-navbar', Navbar);