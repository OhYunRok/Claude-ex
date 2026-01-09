# 물품 판매 사이트

Java Spring Boot와 React를 사용한 풀스택 이커머스 웹 애플리케이션입니다.

## 기술 스택

### Backend
- Java 17
- Spring Boot 3.2.1
- Spring Data JPA
- H2 Database (인메모리)
- Maven

### Frontend
- React 18
- React Router DOM
- Axios
- CSS3

## 주요 기능

- **상품 관리**
  - 상품 목록 조회
  - 상품 상세 정보
  - 카테고리별 필터링
  - 상품 검색

- **장바구니**
  - 상품 추가/삭제
  - 수량 조절
  - 총 금액 계산

- **사용자 관리** (API 구현 완료)
  - 회원 등록
  - 회원 정보 조회/수정

- **주문 관리** (API 구현 완료)
  - 주문 생성
  - 주문 내역 조회
  - 주문 상태 관리

## 프로젝트 구조

```
Claude-ex/
├── backend/                    # Spring Boot 백엔드
│   ├── src/
│   │   └── main/
│   │       ├── java/com/shop/
│   │       │   ├── ShopApplication.java
│   │       │   ├── entity/             # 엔티티 클래스
│   │       │   ├── repository/         # JPA Repository
│   │       │   ├── service/            # 비즈니스 로직
│   │       │   ├── controller/         # REST API 컨트롤러
│   │       │   └── config/             # 설정 클래스
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml
│
└── frontend/                   # React 프론트엔드
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/         # 재사용 가능한 컴포넌트
    │   ├── pages/              # 페이지 컴포넌트
    │   ├── services/           # API 서비스
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## 시작하기

### 사전 요구사항

- Java 17 이상
- Maven 3.6 이상
- Node.js 16 이상
- npm 또는 yarn

### Backend 실행

1. backend 디렉토리로 이동
```bash
cd backend
```

2. Maven 빌드 및 실행
```bash
mvn clean install
mvn spring-boot:run
```

또는 JAR 파일 실행
```bash
mvn clean package
java -jar target/shop-backend-1.0.0.jar
```

Backend 서버는 `http://localhost:8080`에서 실행됩니다.

### Frontend 실행

1. frontend 디렉토리로 이동
```bash
cd frontend
```

2. 의존성 설치
```bash
npm install
```

3. 개발 서버 실행
```bash
npm start
```

Frontend 서버는 `http://localhost:3000`에서 실행됩니다.

## API 엔드포인트

### 상품 (Products)
- `GET /api/products` - 모든 상품 조회
- `GET /api/products/{id}` - 특정 상품 조회
- `GET /api/products/category/{category}` - 카테고리별 상품 조회
- `GET /api/products/search?keyword={keyword}` - 상품 검색
- `POST /api/products` - 상품 생성
- `PUT /api/products/{id}` - 상품 수정
- `DELETE /api/products/{id}` - 상품 삭제

### 사용자 (Users)
- `GET /api/users` - 모든 사용자 조회
- `GET /api/users/{id}` - 특정 사용자 조회
- `GET /api/users/email/{email}` - 이메일로 사용자 조회
- `POST /api/users` - 사용자 생성
- `PUT /api/users/{id}` - 사용자 정보 수정
- `DELETE /api/users/{id}` - 사용자 삭제

### 주문 (Orders)
- `GET /api/orders` - 모든 주문 조회
- `GET /api/orders/{id}` - 특정 주문 조회
- `GET /api/orders/user/{userId}` - 사용자별 주문 조회
- `POST /api/orders` - 주문 생성
- `PATCH /api/orders/{id}/status` - 주문 상태 수정
- `DELETE /api/orders/{id}` - 주문 삭제

## 데이터베이스

프로젝트는 H2 인메모리 데이터베이스를 사용합니다. 애플리케이션 시작 시 자동으로 샘플 데이터가 생성됩니다.

### H2 콘솔 접속
- URL: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:shopdb`
- Username: `sa`
- Password: (비어있음)

## 샘플 데이터

애플리케이션 시작 시 다음과 같은 샘플 데이터가 자동으로 생성됩니다:

- **카테고리**: 전자제품, 의류, 가구, 도서
- **상품**: 각 카테고리별 2-3개 상품
- **사용자**: 일반 사용자, 관리자

## 개발 환경

- Backend 포트: 8080
- Frontend 포트: 3000
- CORS: Frontend에서 Backend API 호출 가능하도록 설정됨

## 향후 개선 사항

- 사용자 인증 및 권한 관리 (JWT)
- 실제 결제 시스템 연동
- 상품 이미지 업로드 기능
- 주문 상태 추적
- 관리자 페이지
- 상품 리뷰 및 평점
- 위시리스트 기능
- MySQL/PostgreSQL 연동

## 라이선스

MIT License
