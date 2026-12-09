const cards = document.querySelectorAll('.card');
const totalDisplay = document.getElementById('total-price');
function calculateTotal() {
    let total = 0;
    cards.forEach(card => {
        const price = Number(card.querySelector('.price').textContent);
        const qty = Number(card.querySelector('.qty').textContent);
        total += price * qty;
    });
    totalDisplay.textContent = total;
}
cards.forEach(card => {
    const plusBtn = card.querySelector('.plus');
    const minusBtn = card.querySelector('.minus');
    const deleteBtn = card.querySelector('.delete');
    const likeBtn = card.querySelector('.like');
    const qtyDisplay = card.querySelector('.qty');

    plusBtn.addEventListener('click', () => {
        qtyDisplay.textContent = Number(qtyDisplay.textContent) + 1;
        calculateTotal();
    });

    minusBtn.addEventListener('click', () => {
        let currentQty = Number(qtyDisplay.textContent);
        if (currentQty > 0) {
            qtyDisplay.textContent = currentQty - 1;
            calculateTotal();
        }
    });

    deleteBtn.addEventListener('click', () => {
        qtyDisplay.textContent = 0;
        calculateTotal();
    });

    likeBtn.addEventListener('click', () => {
        likeBtn.classList.toggle('active');
    });
});

var trashButtons = document.querySelectorAll(".delete"); 
trashButtons.forEach(button => {
    button.addEventListener("click",()=>{
        const card = button.closest(".card")
        card.remove()
    })

})

const form = document.querySelector('.order-form');
const message = document.querySelector('.message');

form.addEventListener('submit', (event) => {
    event.preventDefault(); 

    const total = Number(totalDisplay.textContent);
    if (total === 0) {
        alert("الرجاء اختيار منتج واحد على الأقل قبل تأكيد الطلب!");
        return;
    }

    const name = document.querySelector('.input-name').value;
    const address = document.querySelector('.input-address').value;
    const phone = document.querySelector('.input-phone').value;

    message.textContent = `Merci ${name} ! Votre commande de ${total} DT sera livrée à ${address} (Tél: ${phone}).`;
});