# sportsdb-cache-api

واجهة برمجة تطبيقات (API) لـ TheSportsDB مع طبقة تخزين مؤقت (Caching Layer) مبنية باستخدام Node.js و Express.js و Redis (Upstash) لتجاوز قيود الـ Rate Limit.

## المشكلة (The Problem)

تواجه واجهة برمجة تطبيقات TheSportsDB (v1) المجانية قيودًا صارمة على عدد الطلبات (Rate Limits)، حيث تسمح بطلب واحد فقط في الدقيقة. هذا القيد يجعل من المستحيل تقريبًا بناء تطبيق هاتف محمول يستهلك هذه الواجهة مباشرة، حيث أن التطبيقات الحديثة تتطلب استجابات سريعة والقدرة على إجراء عدة طلبات في فترة زمنية قصيرة لتوفير تجربة مستخدم سلسة.

## الحل (The Solution)

يقدم هذا المشروع حلاً فعالاً لهذه المشكلة من خلال العمل كطبقة تخزين مؤقت (Caching Layer) بين تطبيقك وواجهة TheSportsDB.

- **طبقة التخزين المؤقت**: يعمل هذا الـ API كوسيط، حيث يستقبل الطلبات من تطبيقك، ويتحقق أولاً مما إذا كانت البيانات المطلوبة موجودة في الذاكرة المؤقتة (Cache).
- **استخدام Redis (Upstash)**: يتم استخدام Redis، المقدم من Upstash، كقاعدة بيانات تخزين مؤقت سريعة وفعالة.
- **نمط Cache-Aside**:
  - **Cache Hit**: إذا كانت البيانات المطلوبة موجودة في الذاكرة المؤقتة (Cache Hit)، يتم إرجاعها على الفور، مما يوفر استجابة سريعة للغاية ويقلل الحمل على واجهة TheSportsDB.
  - **Cache Miss**: إذا لم تكن البيانات موجودة في الذاكرة المؤقتة (Cache Miss)، يقوم الـ API بجلبها من واجهة TheSportsDB الأصلية، ثم يقوم بتخزينها في Redis قبل إرجاعها إلى تطبيقك. هذا يضمن أن الطلبات المستقبلية لنفس البيانات ستكون سريعة.

**النتيجة**: يوفر هذا الحل تطبيقًا سريعًا وموثوقًا يتجنب قيود الـ Rate Limit لواجهة TheSportsDB، مما يتيح تجربة مستخدم ممتازة دون القلق بشأن حدود الاستدعاء.

## التقنيات المستخدمة

- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- [Redis (Upstash)](https://upstash.com/)
- [Axios](https://axios-http.com/)
- [dotenv](https://www.npmjs.com/package/dotenv)

## كيفية التشغيل (Getting Started)

### 1. المتطلبات

- [Node.js](https://nodejs.org/en/download/) (يفضل الإصدار 18 أو أحدث)
- حساب [Upstash](https://upstash.com/) مجاني لإنشاء قاعدة بيانات Redis.

### 2. تثبيت المشروع

قم باستنساخ المستودع وتثبيت الاعتماديات:

```bash
# 1. استنساخ المستودع
git clone https://github.com/mohanad10kz/sportsdb-cache-api.git
cd sportsdb-cache-api

# 2. تثبيت الاعتماديات
npm install
```

### 3. إعداد متغيرات البيئة

قم بإنشاء ملف `.env` في جذر المشروع عن طريق نسخ ملف `.env.example`:

```bash
cp .env.example .env
```

ثم قم بتعديل ملف `.env` بالقيم المناسبة:

```
PORT=3000
SPORTSDB_API_KEY="YOUR_THESPORTSDB_API_KEY"
UPSTASH_REDIS_URL="YOUR_UPSTASH_REDIS_URL"
```

- `SPORTSDB_API_KEY`: مفتاح الـ API الخاص بك من TheSportsDB.
- `UPSTASH_REDIS_URL`: رابط اتصال Redis الخاص بك من Upstash (مثال: `redis://:xxxxxx@xxxx.upstash.io:xxxxx`).

### 4. تشغيل السيرفر

يمكنك تشغيل السيرفر في وضع التطوير أو الإنتاج:

```bash
# للتشغيل في وضع التطوير (مع إعادة تشغيل تلقائي باستخدام nodemon)
npm run dev

# للتشغيل في وضع الإنتاج
npm start
```

## توثيق الـ API (API Documentation)

### الـ URL الأساسي (Base URL)

جميع الطلبات تبدأ بـ: `http://localhost:3000/api/v1`

---

### المركز الأول: مركز الدوريات (League Hub)

1.  **جلب تفاصيل الدوري الأساسية**

    - `GET /leagues/:id`
    - **مثال**: `/leagues/4328`

2.  **جلب جدول ترتيب الدوري**

    - `GET /leagues/:id/standings`
    - **كويري بارام اختياري**: `?season=YYYY-YYYY` (إذا لم يتم إرساله، سيجلب الموسم الحالي أو الافتراضي)
    - **مثال**: `/leagues/4328/standings?season=2023-2024`

3.  **جلب فرق الدوري**
    - `GET /leagues/:id/teams`
    - **مثال**: `/leagues/4328/teams`

---

### المركز الثاني: مركز الفرق (Team Hub)

1.  **جلب تفاصيل الفريق الأساسية**

    - `GET /teams/:id`
    - **مثال**: `/teams/133602`

2.  **جلب قائمة لاعبي الفريق (Roster)**
    - `GET /teams/:id/players`
    - **مثال**: `/teams/133602/players`

---

### المركز الثالث: مركز اللاعبين (Player Hub)

1.  **جلب تفاصيل اللاعب الأساسية**

    - `GET /players/:id`
    - **مثال**: `/players/340330`

2.  **جلب ألقاب اللاعب (Honours)**

    - `GET /players/:id/honours`
    - **مثال**: `/players/340330/honours`

3.  **جلب الفرق السابقة للاعب**

    - `GET /players/:id/formerteams`
    - **مثال**: `/players/340330/formerteams`

4.  **جلب عقود اللاعب**

    - `GET /players/:id/contracts`
    - **مثال**: `/players/340330/contracts`

5.  **جلب إنجازات اللاعب (Milestones)**

    - `GET /players/:id/milestones`
    - **مثال**: `/players/340330/milestones`

6.  **جلب نتائج مباريات اللاعب**
    - `GET /players/:id/results`
    - **مثال**: `/players/340330/results`

---

### المركز الرابع: مركز الجداول (Schedules Hub)

1.  **جلب المباريات حسب اليوم**

    - `GET /events/by-day`
    - **كويري بارام اختياري**: `?date=YYYY-MM-DD` (إذا لم يتم إرساله، سيجلب مباريات اليوم الحالي)
    - **مثال**: `/events/by-day?date=2024-10-26`

2.  **جلب مباريات الدوري القادمة**

    - `GET /events/next-by-league/:leagueId`
    - **مثال**: `/events/next-by-league/4328`

3.  **جلب نتائج الدوري السابقة**
    - `GET /events/past-by-league/:leagueId`
    - **مثال**: `/events/past-by-league/4328`

---

### المركز الخامس: تحليل ما بعد المباراة (Post-Match Hub)

1.  **جلب التفاصيل الأساسية للمباراة**

    - `GET /events/details/:eventId`
    - **مثال**: `/events/details/602249`

2.  **جلب إحصائيات المباراة**

    - `GET /events/stats/:eventId`
    - **مثال**: `/events/stats/602249`

3.  **جلب تشكيلات المباراة (Lineups)**

    - `GET /events/lineup/:eventId`
    - **مثال**: `/events/lineup/602249`

4.  **جلب أحداث المباراة (Timeline)**

    - `GET /events/timeline/:eventId`
    - **مثال**: `/events/timeline/602249`

5.  **جلب قنوات البث التلفزيوني للمباراة**

    - `GET /events/tv/:eventId`
    - **مثال**: `/events/tv/602249`

6.  **جلب نتائج المباراة (مسجلي الأهداف)**
    - `GET /events/results/:eventId`
    - **مثال**: `/events/results/602249`
