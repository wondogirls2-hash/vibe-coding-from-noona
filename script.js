// 설문 후 추천받기 버튼 클릭 핸들러
function handleSurvey() {
    // 설문 페이지로 이동하거나 모달을 표시
    alert('설문 페이지로 이동합니다.\n\n건강 상태와 목적에 맞는 맞춤형 영양제를 추천해드리겠습니다.');
    
    // 실제 구현에서는 설문 페이지로 리다이렉트하거나 모달을 표시
    // window.location.href = 'survey.html';
}

// 영양제 직접 선택하기 버튼 클릭 핸들러
function handleSelect() {
    // 영양제 선택 페이지로 이동하거나 모달을 표시
    alert('영양제 선택 페이지로 이동합니다.\n\n다양한 영양제를 직접 선택하고 구매하실 수 있습니다.');
    
    // 실제 구현에서는 영양제 목록 페이지로 리다이렉트
    // window.location.href = 'products.html';
}

// 채팅/상담 아이콘 클릭 핸들러
function handleChat() {
    // 채팅 상담 기능 활성화
    alert('상담원과 연결됩니다.\n\n궁금한 점이 있으시면 언제든지 문의해주세요!');
    
    // 실제 구현에서는 채팅 위젯을 열거나 상담 페이지로 이동
    // openChatWidget();
}

// 하단 네비게이션 아이템 클릭 핸들러
function navigateTo(page) {
    // 모든 네비게이션 아이템에서 active 클래스 제거
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // 클릭된 아이템에 active 클래스 추가
    event.currentTarget.classList.add('active');
    
    // 페이지별 동작
    switch(page) {
        case 'home':
            alert('홈 페이지로 이동합니다.');
            // window.location.href = 'index.html';
            break;
        case 'products':
            alert('제품보기 페이지로 이동합니다.');
            // window.location.href = 'products.html';
            break;
        case 'ai-recommend':
            alert('AI 추천 페이지로 이동합니다.');
            // window.location.href = 'ai-recommend.html';
            break;
        case 'blog':
            alert('블로그 페이지로 이동합니다.');
            // window.location.href = 'blog.html';
            break;
        case 'brand':
            alert('브랜드 페이지로 이동합니다.');
            // window.location.href = 'brand.html';
            break;
    }
}

// 상단 네비게이션 아이콘 클릭 핸들러
document.addEventListener('DOMContentLoaded', function() {
    // 프로필 아이콘 클릭
    document.querySelector('.profile-icon').addEventListener('click', function() {
        alert('프로필 페이지로 이동합니다.');
        // window.location.href = 'profile.html';
    });
    
    // 장바구니 아이콘 클릭
    document.querySelector('.cart-icon').addEventListener('click', function() {
        alert('장바구니 페이지로 이동합니다.');
        // window.location.href = 'cart.html';
    });
    
    // 메뉴 아이콘 클릭
    document.querySelector('.menu-icon').addEventListener('click', function() {
        alert('메뉴를 엽니다.');
        // toggleMobileMenu();
    });
});

// 페이지 로드 시 애니메이션 효과
document.addEventListener('DOMContentLoaded', function() {
    // 메인 텍스트 페이드인 효과
    const mainText = document.querySelector('.main-text h1');
    mainText.style.opacity = '0';
    mainText.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        mainText.style.transition = 'all 1s ease-out';
        mainText.style.opacity = '1';
        mainText.style.transform = 'translateY(0)';
    }, 300);
    
    // 버튼들 순차적 등장 효과
    const buttons = document.querySelectorAll('.action-btn');
    buttons.forEach((button, index) => {
        button.style.opacity = '0';
        button.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            button.style.transition = 'all 0.8s ease-out';
            button.style.opacity = '1';
            button.style.transform = 'translateY(0)';
        }, 800 + (index * 200));
    });
    
    // 배지들 애니메이션
    const badges = document.querySelectorAll('.badge');
    badges.forEach((badge, index) => {
        badge.style.opacity = '0';
        badge.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            badge.style.transition = 'all 0.6s ease-out';
            badge.style.opacity = '1';
            badge.style.transform = 'scale(1)';
        }, 1000 + (index * 100));
    });
    
    // 채팅 아이콘 애니메이션
    const chatIcon = document.querySelector('.chat-icon');
    chatIcon.style.opacity = '0';
    chatIcon.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        chatIcon.style.transition = 'all 0.8s ease-out';
        chatIcon.style.opacity = '1';
        chatIcon.style.transform = 'translateY(0)';
    }, 1500);
});

// 스크롤 효과 (모바일에서 스크롤이 있을 경우)
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.background-image');
    
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// 터치 이벤트 처리 (모바일)
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // 위로 스와이프 - 다음 섹션으로
            console.log('위로 스와이프');
        } else {
            // 아래로 스와이프 - 이전 섹션으로
            console.log('아래로 스와이프');
        }
    }
}

// 키보드 접근성
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        const focusedElement = document.activeElement;
        if (focusedElement && focusedElement.onclick) {
            focusedElement.onclick();
        }
    }
});

// 버튼 포커스 스타일 개선
const actionButtons = document.querySelectorAll('.action-btn');
actionButtons.forEach(button => {
    button.addEventListener('focus', function() {
        this.style.outline = '3px solid #4A90E2';
        this.style.outlineOffset = '2px';
    });
    
    button.addEventListener('blur', function() {
        this.style.outline = 'none';
    });
});
