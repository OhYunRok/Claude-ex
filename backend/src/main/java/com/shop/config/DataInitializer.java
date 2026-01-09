package com.shop.config;

import com.shop.entity.Product;
import com.shop.entity.User;
import com.shop.repository.ProductRepository;
import com.shop.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
@RequiredArgsConstructor
public class DataInitializer implements ApplicationRunner {
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @Override
    public void run(ApplicationArguments args) {
        // 샘플 사용자 생성
        User user1 = new User(null, "user@example.com", "password123", "홍길동", "서울시 강남구", "010-1234-5678");
        User user2 = new User(null, "admin@example.com", "admin123", "관리자", "서울시 서초구", "010-9876-5432");
        userRepository.save(user1);
        userRepository.save(user2);

        // 샘플 상품 생성 - 전자제품
        productRepository.save(new Product(null, "iPhone 15 Pro", "최신 애플 스마트폰",
            new BigDecimal("1590000"), 50, "https://via.placeholder.com/300", "전자제품"));

        productRepository.save(new Product(null, "MacBook Pro 16", "M3 Pro 칩셋 탑재",
            new BigDecimal("3690000"), 30, "https://via.placeholder.com/300", "전자제품"));

        productRepository.save(new Product(null, "AirPods Pro", "노이즈 캔슬링 무선 이어폰",
            new BigDecimal("359000"), 100, "https://via.placeholder.com/300", "전자제품"));

        // 샘플 상품 생성 - 의류
        productRepository.save(new Product(null, "나이키 에어 조던", "클래식 농구화",
            new BigDecimal("189000"), 75, "https://via.placeholder.com/300", "의류"));

        productRepository.save(new Product(null, "아디다스 트랙 재킷", "스포츠 트레이닝 재킷",
            new BigDecimal("129000"), 60, "https://via.placeholder.com/300", "의류"));

        // 샘플 상품 생성 - 가구
        productRepository.save(new Product(null, "허먼밀러 에어론 체어", "인체공학 사무용 의자",
            new BigDecimal("1890000"), 20, "https://via.placeholder.com/300", "가구"));

        productRepository.save(new Product(null, "IKEA 책상", "조립식 사무용 책상",
            new BigDecimal("129000"), 40, "https://via.placeholder.com/300", "가구"));

        // 샘플 상품 생성 - 도서
        productRepository.save(new Product(null, "클린 코드", "로버트 C. 마틴의 소프트웨어 장인 정신",
            new BigDecimal("32000"), 150, "https://via.placeholder.com/300", "도서"));

        productRepository.save(new Product(null, "이펙티브 자바", "조슈아 블로크의 자바 프로그래밍 가이드",
            new BigDecimal("36000"), 120, "https://via.placeholder.com/300", "도서"));

        productRepository.save(new Product(null, "리팩터링", "마틴 파울러의 코드 개선 기법",
            new BigDecimal("35000"), 100, "https://via.placeholder.com/300", "도서"));
    }
}
