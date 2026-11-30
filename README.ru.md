# Hotel Paradise

[English](README.md) | Русский

Сайт отеля на Django, SQLite и Bootstrap. Есть поиск номеров по датам, бронирование, форма обратной связи и админка. Интерфейс на русском и английском.

## Запуск

Нужен Python 3.12. Из папки проекта:

```bash
python -m venv .venv
```

Windows: `.venv\Scripts\Activate.ps1`  
Linux / macOS: `source .venv/bin/activate`

```bash
pip install -r requirements.txt
python hotel_paradise/manage.py migrate
python hotel_paradise/manage.py seed_demo
python hotel_paradise/manage.py createsuperuser
python hotel_paradise/manage.py runserver
```

Сайт: http://127.0.0.1:8000/  
Админка: http://127.0.0.1:8000/admin/

`seed_demo` добавляет три номера с фотографиями. Номера, брони и сообщения гостей доступны в админке. Отмена брони освобождает даты. Стоимость считается по числу ночей.

## Проверки

```bash
python hotel_paradise/manage.py check
python hotel_paradise/manage.py makemigrations --check --dry-run
python hotel_paradise/manage.py test hotel_paradise/
```

## Настройки

Для публикации задайте `DJANGO_DEBUG=false`, `DJANGO_SECRET_KEY` и `DJANGO_ALLOWED_HOSTS`. Файл `.env` автоматически не читается. На сервере отдельно настраиваются HTTPS, WSGI/ASGI и раздача static/media.

Переводы находятся в `hotel_paradise/locale/ru/LC_MESSAGES/django.po`. После изменения выполните `python manage.py compilemessages` из папки `hotel_paradise` (нужен GNU gettext).

Оплата и письма не подключены. Сообщения сохраняются в базе. Контакты, команда и отзывы пока демонстрационные.

Дизайн: HTML Codex. Ссылки авторов сохранены в подвале.
