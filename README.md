# Flower-Shop DB (flower-shop-app)

Учебный проект, демонстрирующий взаимодействие веб-приложения на **Node.js / Express** с базой данных **PostgreSQL** при помощи ORM **Sequelize**, запущенных в **Docker**. Проект описывает предметную область цветочного магазина (8 связанных таблиц), предоставляет полный REST API, набор параметризованных SQL-запросов, постраничную выгрузку и интерактивную документацию **Swagger (OpenAPI 3.0.0)**.

## Структура базы данных

База данных состоит из 8 сущностей с внешними ключами и правилами ссылочной целостности (`CASCADE` / `RESTRICT`):

- `goodsgroups` — группы товаров (иерархический справочник с самоссылкой `base_goods_group`)
- `goods` — товары
- `pricelists` — прайс-листы
- `pricelistitems` — позиции прайс-листа (составной ключ `price_list_id`, `goods_id`)
- `employees` — сотрудники (`Флорист`, `Кассир`, `Сотрудник выдачи`)
- `customers` — клиенты
- `sales` — продажи
- `saleitems` — позиции продажи (составной ключ `sale_id`, `goods_id`)

> Чтобы отобразить схему БД из ЛР № 9, сохрани её изображение в корень репозитория под именем `db-schema.png` и раскомментируй строку ниже:
>
> `![Схема БД Flower-Shop](db-schema.png)`

## Инструкции по установке

Для запуска потребуются **Docker Desktop** (с Docker Compose) и при локальной разработке — **Node.js 20+**.

1. Клонируйте репозиторий:
   ```bash
   git clone https://github.com/Shira228/flower-shop-db.git
   cd flower-shop-db
   ```
2. Убедитесь, что в корне проекта есть файл `.env` с переменными окружения:
   ```env
   POSTGRESDB_USER=flower-app
   POSTGRESDB_ROOT_PASSWORD=123456
   POSTGRESDB_DATABASE=flower-shop-db
   POSTGRESDB_LOCAL_PORT=5433
   POSTGRESDB_DOCKER_PORT=5432
   NODE_LOCAL_PORT=6868
   NODE_DOCKER_PORT=8080
   ```
3. Установите зависимости (для локального запуска):
   ```bash
   cd flower-shop-app
   npm install
   cd ..
   ```
4. Соберите и запустите контейнеры:
   ```bash
   docker compose up -d --build
   ```

## Использование

После запуска сервер доступен на порту `6868` (`http://localhost:6868`).

Пример создания группы товаров (`POST /api/goodsgroups`):
```json
{
  "name": "Розы",
  "description": "Срезанные розы",
  "baseGoodsGroup": null
}
```

Пример получения списка товаров с пагинацией:
```bash
curl "http://localhost:6868/api/goods/paged?page=1&size=10"
```

Пример получения подгрупп по имени родительской группы:
```bash
curl -X GET "http://localhost:6868/api/goodsgroups/by-parent-name" \
  -H "Content-Type: application/json" \
  -d '{"name": "Розы"}'
```

## Вклад (Contributing)

Если вы хотите предложить улучшение или исправление:

1. Сделайте Fork репозитория.
2. Создайте ветку для изменений: `git checkout -b feature/my-change`.
3. Зафиксируйте изменения: `git commit -m "описание изменений"`.
4. Отправьте ветку и откройте Pull Request.

## Документация

Интерактивная документация REST API (Swagger UI, OpenAPI 3.0.0) доступна после запуска контейнеров по адресу:

- **Swagger UI:** `http://localhost:6868/api-docs`

Основные группы маршрутов:

- `/api/goodsgroups` — группы товаров (CRUD и SQL-запрос подгрупп)
- `/api/goods` — товары (CRUD, постраничная выгрузка `/paged` и поиск по группе)
- `/api/pricelists` — прайс-листы (CRUD и SQL-запросы)
- `/api/pricelistitems` — позиции прайс-листа (составной ключ `/:priceListId/:goodsId`)
- `/api/employees` — сотрудники
- `/api/customers` — клиенты
- `/api/sales` — продажи (CRUD и SQL-запросы)
- `/api/saleitems` — позиции продажи (составной ключ `/:saleId/:goodsId`)

## Лицензия

Проект распространяется под лицензией **ISC** (см. `flower-shop-app/package.json`).

## Контактная информация

- **Автор:** Ашуров Амет, группа И-2-25
- **Репозиторий:** [github.com/Shira228/flower-shop-db](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2FShira228%2Fflower-shop-db)
- **Вопросы и предложения:** через раздел [Issues](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2FShira228%2Fflower-shop-db%2Fissues) в репозитории

## Благодарности

В проекте используются технологии с открытым исходным кодом:

- [Node.js](https://www.google.com/search?q=https%3A%2F%2Fnodejs.org%2F) и [Express](https://www.google.com/search?q=https%3A%2F%2Fexpressjs.com%2F)
- [PostgreSQL](https://www.google.com/search?q=https%3A%2F%2Fwww.postgresql.org%2F) и [Sequelize ORM](https://www.google.com/search?q=https%3A%2F%2Fsequelize.org%2F)
- [Swagger UI Express](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Fscottie1984%2Fswagger-ui-express) и [swagger-jsdoc](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2FSurnet%2Fswagger-jsdoc)
- [Docker](https://www.google.com/search?q=https%3A%2F%2Fwww.docker.com%2F)
