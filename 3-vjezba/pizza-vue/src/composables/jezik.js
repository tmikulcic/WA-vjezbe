import { ref, watch } from 'vue';

let spremljeniJezik = 'hr';
try {
    if (localStorage.getItem('pizza-jezik') === 'en') spremljeniJezik = 'en';
} catch {}

export const jezik = ref(spremljeniJezik);

watch(jezik, vrijednost => {
    document.documentElement.lang = vrijednost;
    try { localStorage.setItem('pizza-jezik', vrijednost); } catch {}
}, { immediate: true });

const prijevodi = {
    'Jelovnik': 'Menu',
    'Odaberi pizzu i naruči dostavu.': 'Choose your pizza and order delivery.',
    'Iz naše peći, na vaš stol': 'From our oven to your table',
    'Detalji': 'Details', 'Odaberi': 'Select', 'Natrag na popis': 'Back to menu',
    'Sastojci': 'Ingredients', 'Cijene': 'Prices', 'Veličina': 'Size',
    'mala': 'small', 'srednja': 'medium', 'jumbo': 'jumbo',
    'Količina': 'Quantity', 'Smanji količinu': 'Decrease quantity', 'Povećaj količinu': 'Increase quantity',
    'Ukupno': 'Total', 'Ukupna cijena': 'Order total',
    'Dodaj u košaricu': 'Add to cart', 'Spremi promjene': 'Save changes',
    'Zatvori odabir': 'Close selection', 'Košarica': 'Your cart',
    'Uredi': 'Edit', 'Ukloni': 'Remove', 'Podaci za dostavu': 'Delivery details',
    'Prezime': 'Last name', 'Adresa': 'Address', 'Telefon': 'Phone',
    'Slanje…': 'Sending…', 'Pošalji narudžbu': 'Place order',
    'rajčica': 'tomato', 'sir': 'cheese', 'bosiljak': 'basil', 'šunka': 'ham',
    'gljive': 'mushrooms', 'tunjevina': 'tuna', 'crveni luk': 'red onion',
    'paprika': 'bell pepper', 'panceta': 'pancetta', 'vrhnje': 'cream',
    'kulen': 'spicy sausage', 'feferoni ljuti': 'hot peppers',
    'Nije moguće dohvatiti pizze. Provjerite poslužitelj.': 'Unable to load pizzas. Please check the server.',
    'Nije moguće dohvatiti detalje pizze.': 'Unable to load pizza details.',
    'Poslužitelj nije dostupan. Pokušajte ponovno.': 'The server is unavailable. Please try again.',
    'Narudžba je uspješno poslana.': 'Your order has been placed successfully.',
    'Nisu specificirane naručene pizze.': 'Please add a pizza to your cart.',
    'Unesite prezime, adresu i broj telefona za dostavu.': 'Enter your last name, address and phone number for delivery.',
    'Svaka pizza mora imati naziv i veličinu.': 'Each pizza must have a name and size.',
    'Količina mora biti pozitivan cijeli broj.': 'Quantity must be a positive whole number.',
    'Zahtjev nije moguće obraditi. Provjerite JSON podatke.': 'Unable to process the request. Please check the JSON data.'
};

export function t(tekst) {
    if (jezik.value === 'hr') return tekst;
    if (prijevodi[tekst]) return prijevodi[tekst];
    return tekst
        .replace(/^Pizza s nazivom '(.*)' nije pronađena\.$/, "Pizza '$1' was not found.")
        .replace(/^Pizza s nazivom '(.*)' nije dostupna\.$/, "Pizza '$1' is unavailable.")
        .replace(/^Veličina '(.*)' nije dostupna za pizzu '(.*)'\.$/, "Size '$1' is unavailable for pizza '$2'.");
}

export function sastojci(pizza) {
    return pizza.sastojci.map(sastojak => t(sastojak)).join(', ');
}
