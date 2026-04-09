const initialFeeds = [
    {
        name: "래미안 대치팰리스",
        location: "강남구 대치동",
        size: "84㎡",
        floor: "12층",
        time: "3분 전",
        price: "29억 5천",
        badgeText: "전고점比 +2억",
        badgeType: "up",
        highlight: true
    },
    {
        name: "힐스테이트 판교",
        location: "성남시 분당구",
        size: "59㎡",
        floor: "7층",
        time: "11분 전",
        price: "11억 2천",
        badgeText: "전월比 -3천",
        badgeType: "down",
        highlight: false
    },
    {
        name: "e편한세상 금빛 그랑메종",
        location: "인천 서구",
        size: "84㎡",
        floor: "15층",
        time: "18분 전",
        price: "4억 8천",
        badgeText: "신고가",
        badgeType: "new-high",
        highlight: false
    }
];

const feedContainer = document.getElementById("feedContainer");

function createFeedItem(data, isNew = false) {
    const item = document.createElement("div");
    item.className = `feed-item ${data.highlight ? 'highlight-bg' : ''} ${isNew ? 'new-item' : ''}`;
    
    item.innerHTML = `
        <div class="feed-info">
            <div class="apt-name">${data.name}</div>
            <div class="feed-meta">${data.location} · ${data.size} · ${data.floor}</div>
            <div class="feed-time">${data.time}</div>
        </div>
        <div class="feed-right">
            <div class="price">${data.price}</div>
            <div class="badge ${data.badgeType}">${data.badgeText}</div>
        </div>
    `;
    return item;
}

// 초기 데이터 렌더링
function renderInitial() {
    initialFeeds.forEach(feed => {
        feedContainer.appendChild(createFeedItem(feed, false));
    });
}

renderInitial();

// 더미 데이터 생성을 위한 풀
const dummyDataPool = [
    { name: "반포 자이", location: "서초구 반포동", size: "84㎡", floor: "21층", price: "34억", badgeText: "신고가", badgeType: "new-high", highlight: false },
    { name: "마포 래미안 푸르지오", location: "마포구 아현동", size: "59㎡", floor: "10층", price: "13억 5천", badgeText: "전월比 +5천", badgeType: "up", highlight: false },
    { name: "동탄역 롯데캐슬", location: "화성시 오산동", size: "84㎡", floor: "34층", price: "15억", badgeText: "전고점比 -1억", badgeType: "down", highlight: false },
    { name: "트리마제", location: "성동구 성수동", size: "84㎡", floor: "40층", price: "38억", badgeText: "로얄층 거래", badgeType: "new-high", highlight: true },
    { name: "송파 헬리오시티", location: "송파구 가락동", size: "84㎡", floor: "15층", price: "19억 8천", badgeText: "전월比 보합", badgeType: "down", highlight: false }
];

let addedCount = 0;

// 새로 고침 시뮬레이션
setInterval(() => {
    // 풀에서 하나를 순서대로 가져옴
    const data = dummyDataPool[addedCount % dummyDataPool.length];
    
    // 새 아이템 설정
    const newFeedData = {
        ...data,
        time: "방금 전"
    };

    const newElement = createFeedItem(newFeedData, true);
    
    // 피드의 최상단에 새 아이템 추가
    feedContainer.insertBefore(newElement, feedContainer.firstChild);

    // 요소가 10개를 넘어가면 제일 마지막 요소 삭제 (DOM 안정화)
    if (feedContainer.children.length > 10) {
        feedContainer.removeChild(feedContainer.lastChild);
    }
    
    // 시간 텍스트 업데이트 로직 ("방금 전"을 "1분 전" 등으로 느낌만 변경)
    const timeElements = feedContainer.querySelectorAll('.feed-time');
    timeElements.forEach((el, index) => {
        if (index > 0 && el.innerText === "방금 전") {
            el.innerText = "1분 전";
        }
    });

    addedCount++;
}, 4000); // 4초마다 새로운 실거래 기록 추가

// 필터 버튼 클릭 인터랙션
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
    });
});
