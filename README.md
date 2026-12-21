# Панель репостів WhatsApp → Telegram: демо

**Відкрити демо:** https://kostia1001.github.io/repost-panel-demo/

Панель для магазину, який перепродає товари постачальників. Постачальники викладають товари у своїх WhatsApp-каналах і групах, а панель:

1. сама забирає нові пости разом з фото (альбоми склеює в один товар);
2. розпізнає назву, стан і ціну, навіть коли кожен постачальник пише по-своєму («usd：9700», «17.5€», «Price on request»);
3. рахує ціну магазину: націнка сумою чи відсотком, переведення валюти за курсом дня, округлення, окремо для кожного постачальника;
4. позначає повтори (те саме фото від різних постачальників), підказує найдешевшу пропозицію й товари, які варто перевірити;
5. показує картку товару: власниця перевіряє ціну й натискає «Опублікувати» (або «Пропустити»);
6. публікує в її Telegram-канали по черзі, з паузами між постами; можна ввімкнути нічну паузу.

Ще є: фільтр постачальника за стоп-словами й діапазоном ціни, історія всіх рішень з вивантаженням у Excel, статистика (скільки прийшло й опубліковано, націнка, коли приходять товари, рішення за постачальниками), сповіщення в Telegram, вигляд на телефоні з нижнім меню.

## Що можна натиснути в демо

- **Нові товари:** «Опублікувати», «Пропустити», «Повернути», збільшення фото, «Детальніше», фільтр за постачальником, режим «Вибрати».
- **Постачальники:** увімкнути / вимкнути постачальника, налаштування націнки й валюти, знайдені нові канали.
- **Історія і Статистика:** день / тиждень / місяць, Excel-файли.
- **Налаштування:** канали Telegram, назви в каналі, шкіри для націнки.

Це статичні сторінки, зняті зі справжньої панелі на вигаданому магазині «Оксамит». Постачальники, товари й ціни вигадані. Дії з товарами відтворюють справжні відповіді панелі, записані заздалегідь; нічого нікуди не надсилається і не зберігається.

## Як зроблено

Python (FastAPI), SQLite, htmx, Tabler; WhatsApp через WAHA, публікація через Telegram Bot API, курси валют з відкритого API, Excel (openpyxl). Працює в Docker на власному сервері.

## Фото

Фото сумок мають відкриті ліцензії; деякі обрізані.

| Фото | Автор | Ліцензія |
|---|---|---|
| [Полиці з сумками, Гонконг](https://commons.wikimedia.org/w/index.php?curid=175454071), [ще одна полиця](https://commons.wikimedia.org/w/index.php?curid=175454068) | MATOWU HAUDOSM | CC0 1.0 |
| [Hermes Ostrich Birkin Bag](https://commons.wikimedia.org/w/index.php?curid=18059302) | Wen-Cheng Liu | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| [Kelly Bag](https://commons.wikimedia.org/w/index.php?curid=18058526) | Wen-Cheng Liu | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| [Croc Birkin bag](https://commons.wikimedia.org/w/index.php?curid=45452222) | Ohconfucius | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [Pink Birkin bag (2)](https://commons.wikimedia.org/w/index.php?curid=3460684) | Yvette Religioso-Ilagan | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| [ingrid's birkin](https://www.flickr.com/photos/36321464@N00/743065578) | Yvette Ilagan | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| [Red Crocodile Kelly Bag](https://commons.wikimedia.org/w/index.php?curid=18059365) | Herry Lawford | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| [Stylish Brown Leather Handbag](https://www.flickr.com/photos/198895458@N04/53097411519) | personalgraphic.official | CC0 1.0 |
| [Luxurious handbag](https://www.rawpixel.com/image/5921479/photo-image-public-domain-shadow-black) | rawpixel | CC0 1.0 |

Назви моделей сумок у демо — лише опис товару; магазин і дані вигадані.
