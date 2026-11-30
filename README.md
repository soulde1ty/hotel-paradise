# Hotel Paradise

English | [Русский](README.ru.md)

A hotel website built with Django, SQLite and Bootstrap. Includes room search, booking, a contact form and an admin panel. Available in English and Russian.

## Run locally

Use Python 3.12. From the project folder:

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

Website: http://127.0.0.1:8000/  
Admin: http://127.0.0.1:8000/admin/

`seed_demo` adds three sample rooms with photos. Manage rooms, bookings and guest messages in the admin panel. Cancelling a booking frees its dates. Prices are calculated per night.

## Checks

```bash
python hotel_paradise/manage.py check
python hotel_paradise/manage.py makemigrations --check --dry-run
python hotel_paradise/manage.py test hotel_paradise/
```

## Configuration

For deployment, set `DJANGO_DEBUG=false`, `DJANGO_SECRET_KEY` and `DJANGO_ALLOWED_HOSTS`. The app does not load `.env` automatically. Configure HTTPS, WSGI/ASGI and static/media serving on your server.

Translations are in `hotel_paradise/locale/ru/LC_MESSAGES/django.po`. After editing, run `python manage.py compilemessages` from `hotel_paradise` (requires GNU gettext).

Payments and email are not connected. Contact messages are saved in the database. Contact details, team profiles and reviews are sample content.

Design by HTML Codex. Author links are kept in the footer.
