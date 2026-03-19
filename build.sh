#!/usr/bin/env bash

pip install -r requirements.txt

cd project

python manage.py collectstatic --noinput
python manage.py migrate