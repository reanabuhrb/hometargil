# Shopping Cart – Session Lab

שרת Node.js + Express לניהול סל קניות. המשתמשים והמוצרים נשמרים ב-MySQL, וסל הקניות נשמר ב-Session בלבד.

## הרצה

1. להפעיל MySQL ב-XAMPP.
2. לייבא ב-phpMyAdmin את `database/shopping_db.sql` (פעם אחת).
3. להריץ:

```
npm install
npm start
```

השרת עולה בכתובת http://localhost:3000. ברירת המחדל היא המשתמש `root` ללא סיסמה. לשינוי ההגדרות יש להעתיק את `.env.example` ל-`.env`.

## מבנה (MVVM)

| תיקייה | תפקיד |
|---|---|
| `models` | שאילתות SQL עם פרמטרים |
| `viewModels` | לוגיקה ובדיקות תקינות |
| `views` | מבנה אחיד לתשובות JSON: `{ success, message, data }` |
| `routes` | Routers לפי נושאים |
| `middleware` | בדיקת כניסה, הרשאות ושגיאות |
| `config` | חיבור ל-DB והגדרות Session |

## נתיבים

| # | פעולה | Method | נתיב | Body |
|---|---|---|---|---|
| 1 | כניסה | POST | `/api/auth/login` | `{ "username", "password" }` |
| 2 | רשימת מוצרים | GET | `/api/products` | |
| 3 | הצגת הסל | GET | `/api/cart` | |
| 4 | הוספה לסל | POST | `/api/cart/items` | `{ "productId", "quantity" }` |
| 5 | עדכון כמות | PUT | `/api/cart/items/:productId` | `{ "quantity" }` |
| 6 | מחיקת מוצר | DELETE | `/api/cart/items/:productId` | |
| 7 | סכום הקנייה | GET | `/api/cart/total` | |
| 8 | סכום אחרי הנחה (VIP) | GET | `/api/cart/discount` | |
| 9 | ריקון הסל | DELETE | `/api/cart` | |
| 10 | יציאה | POST | `/api/auth/logout` | |

כל הנתיבים, מלבד כניסה ורשימת מוצרים, דורשים כניסה למערכת.

**11. תוקף Session:** 5 דקות ללא פעילות. כל בקשה מחדשת את התוקף. לאחר מכן מתקבל 401 והסל נמחק. לבדיקה מהירה אפשר להוסיף ל-`.env` את `SESSION_MAX_AGE_MS=10000`.

## בדיקות

לייבא ל-Postman את `postman/shopping-cart.postman_collection.json` ולהריץ את הבקשות לפי הסדר.
