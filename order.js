const TOKEN = '8441619202:AAHzdIYlivq2-MqdI9DKQ62Z-ypBUGWhqUI'
const CHAT_ID = '-1003961532561'
const URL_API = `https://api.telegram.org/bot${TOKEN}/sendMessage`

const succes = document.querySelector('.succes');

document.getElementById('form').addEventListener('submit', function(e) {
    e.preventDefault(0);
    
    let message = '🎉Бронированние столика🎉\n' + '\n' + 'Имя: ' + this.name.value + '\n' + 'Номер телефона: ' + this.phone.value + '\n' + 'Email: ' + this.email.value + '\n' + 'Дата: ' + this.eventDate.value + '\n' + '\n' + 'Клиент прийдёт в течении пару дней';

    axios.post(URL_API, {
        chat_id: CHAT_ID,
        parse_mode: 'html',
        text: message
    })
    .then((res) => {
        //сообщение доставилось
        succes.classList.remove('disp');
    })
    .catch((err) => {
        //сообщение не дошло
        console.warm(err);
    })
    .finally(() => {
        //в любом варианте
        console.log('Скрипт выполнен')
    } )

})