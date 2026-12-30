# ግርማ ኤሌክትሮኒክስ ጥገና እና መሸጫ

## የሚያስፈልጉ
JDK 17 ወይም ከዚያ በላይ፣ IntelliJ IDEA፣ Node.js 20 ወይም ከዚያ በላይ፣ ኢንተርኔት (ለመጀመሪያ ጊዜ)።

## 1. ጀርባ (Spring Boot)
1. IntelliJ → Open → `backend/pom.xml` → Open as Project
2. Maven እስኪጨርስ ይጠብቁ
3. `ShopApplication.java` ን ከፍተው Run ይጫኑ (http://localhost:8080)

## 2. ፊት ለፊት (React)
    cd frontend
    npm install
    npm run dev
ከዚያ http://localhost:5173 ይክፈቱ።

## 3. የደረሱ ጥያቄዎችን ማየት
በIntelliJ Run Configuration ውስጥ Environment variable `ADMIN_KEY=የራስዎ-ሚስጥር` ያስገቡ፤ ከዚያ፦

    curl -H "X-Admin-Key: የራስዎ-ሚስጥር" http://localhost:8080/api/requests
