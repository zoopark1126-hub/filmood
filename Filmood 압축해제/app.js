// Filmood Application State and Core Logic

// 1. 기본 영화 정보 목록 (Catalog Master)
const DEFAULT_MOVIE_CATALOG = [
    {
        id: 1,
        title: "라라랜드 (La La Land)",
        director: "데이미언 셔젤",
        year: 2016,
        poster: "assets/lalaland.png",
        description: "꿈과 현실, 그 사이에서 방황하는 황홀하고 달콤 씁쓸한 청춘들의 사랑과 열망에 대하여."
    },
    {
        id: 2,
        title: "어바웃 타임 (About Time)",
        director: "리처드 커티스",
        year: 2013,
        poster: "assets/abouttime.png",
        description: "매일 살아가는 평범한 순간들이 결국 가장 눈부신 시간 여행이었음을 일깨워주는 영화."
    },
    {
        id: 3,
        title: "이터널 선샤인 (Eternal Sunshine)",
        director: "미셸 공드리",
        year: 2004,
        poster: "assets/eternalsunshine.png",
        description: "아픈 사랑의 기억을 지우려 할수록 더욱 깊고 선명하게 새겨지는 마음의 흔적."
    },
    {
        id: 4,
        title: "리틀 포레스트 (Little Forest)",
        director: "임순례",
        year: 2018,
        poster: "assets/littleforest.png",
        description: "잠시 쉬어가도, 다른 길로 가도 괜찮은 나만의 작은 숲을 가꾸는 치유의 이야기."
    },
    {
        id: 5,
        title: "인터스텔라 (Interstellar)",
        director: "크리스토퍼 놀란",
        year: 2014,
        poster: "assets/interstellar.png",
        description: "광활하고 차가운 우주 속 시공간을 뚫고 닿는 유일한 인력, 사랑과 인류의 위대한 여정."
    }
];

let movieCatalog = [];

// 2. 전체 제공 감정 태그 정의
const MOOD_TAGS_META = {
    "따뜻한": { class: "mood-warm", fillClass: "fill-warm" },
    "쓸쓸한": { class: "mood-lonely", fillClass: "fill-lonely" },
    "몽환적인": { class: "mood-dreamy", fillClass: "fill-dreamy" },
    "여운이남는": { class: "mood-lingering", fillClass: "fill-lingering" },
    "긴장감넘치는": { class: "mood-tense", fillClass: "fill-tense" },
    "잔잔한": { class: "mood-calm", fillClass: "fill-calm" },
    "설레는": { class: "mood-fluttering", fillClass: "fill-fluttering" },
    "유쾌한": { class: "mood-cheerful", fillClass: "fill-cheerful" },
    "웅장한": { class: "mood-grand", fillClass: "fill-grand" }
};

// 3. 최초 실행을 위한 감성 기본 리뷰 데이터 (Seed Data)
const DEFAULT_REVIEWS = [
    // 라라랜드
    {
        id: "default_1",
        movieId: 1,
        rating: 5,
        tags: ["몽환적인", "설레는", "쓸쓸한"],
        content: "라벤더빛 보랏빛 하늘 아래 두 사람의 탭댄스는 볼 때마다 마음을 두근거리게 만들어요.",
        date: "2026-06-01"
    },
    {
        id: "default_2",
        movieId: 1,
        rating: 4,
        tags: ["쓸쓸한", "여운이남는"],
        content: "마지막 서로를 향해 짓는 찰나의 미소가 지독하게 아름답고도 가슴 시리게 다가왔습니다.",
        date: "2026-06-10"
    },
    // 어바웃 타임
    {
        id: "default_3",
        movieId: 2,
        rating: 5,
        tags: ["따뜻한", "여운이남는", "유쾌한"],
        content: "평범한 오늘 하루를 한 번 더 살아보는 일. 삶을 사랑할 수밖에 없게 해주는 최고의 영화.",
        date: "2026-06-03"
    },
    {
        id: "default_4",
        movieId: 2,
        rating: 5,
        tags: ["따뜻한", "잔잔한"],
        content: "눈 비 내리는 결혼식 속 환한 미소처럼, 인생의 폭풍우 속에서도 따스함을 알려주는 영화.",
        date: "2026-06-15"
    },
    // 이터널 선샤인
    {
        id: "default_5",
        movieId: 3,
        rating: 5,
        tags: ["몽환적인", "쓸쓸한", "여운이남는"],
        content: "지우고 싶었던 기억의 가장자리에서 너를 다시 만났을 때의 먹먹함. 기억 속 설원에서 누워있던 모습이 잊히지 않아요.",
        date: "2026-06-05"
    },
    {
        id: "default_6",
        movieId: 3,
        rating: 4,
        tags: ["쓸쓸한", "몽환적인"],
        content: "차가운 겨울 바다와 오렌지빛 머리카락, 슬프도록 몽환적인 기억의 미로.",
        date: "2026-06-12"
    },
    // 리틀 포레스트
    {
        id: "default_7",
        movieId: 4,
        rating: 5,
        tags: ["따뜻한", "잔잔한"],
        content: "계절에 맞춰 씨앗을 심고, 요리를 지어 나누며 상처 입은 마음을 천천히 찌개 끓이듯 데우는 시간.",
        date: "2026-06-08"
    },
    {
        id: "default_8",
        movieId: 4,
        rating: 4,
        tags: ["잔잔한", "따뜻한"],
        content: "특별한 갈등 없이도 사계절의 숲과 음식을 바라보는 것만으로 거대한 치유가 찾아옵니다.",
        date: "2026-06-14"
    },
    // 인터스텔라
    {
        id: "default_9",
        movieId: 5,
        rating: 5,
        tags: ["웅장한", "긴장감넘치는", "여운이남는"],
        content: "블랙홀 너머 차원을 뛰어넘는 아버지와 딸의 연결고리. 압도적인 영상미와 묵직한 사랑의 감정.",
        date: "2026-06-07"
    },
    {
        id: "default_10",
        movieId: 5,
        rating: 4,
        tags: ["웅장한", "여운이남는"],
        content: "한스 짐머의 웅장한 오르간 사운드와 함께 고요한 우주 공간을 유영하며 느꼈던 거대한 전율.",
        date: "2026-06-18"
    }
];

// App State
let reviews = [];
let currentMovieId = null;
let currentFilterMood = "all";

// 4. 로컬스토리지 및 데이터 관리 초기화
function initData() {
    // 영화 카탈로그 로드
    const savedCatalog = localStorage.getItem("filmood_catalog");
    if (savedCatalog) {
        movieCatalog = JSON.parse(savedCatalog);
    } else {
        movieCatalog = [...DEFAULT_MOVIE_CATALOG];
        localStorage.setItem("filmood_catalog", JSON.stringify(movieCatalog));
    }

    // 리뷰 로드
    const savedReviews = localStorage.getItem("filmood_reviews");
    if (savedReviews) {
        reviews = JSON.parse(savedReviews);
    } else {
        reviews = [...DEFAULT_REVIEWS];
        localStorage.setItem("filmood_reviews", JSON.stringify(reviews));
    }
}

// 5. 평점 계산 및 투표 정보 분석 헬퍼
function calculateMovieStats(movieId) {
    const movieReviews = reviews.filter(r => r.movieId === movieId);
    const totalReviews = movieReviews.length;

    // 평균 별점 계산
    const sumRating = movieReviews.reduce((acc, r) => acc + r.rating, 0);
    const avgRating = totalReviews > 0 ? (sumRating / totalReviews).toFixed(1) : "0.0";

    // 감정 태그 투표수 및 비율 연산
    const tagCounts = {};
    // 모든 태그 목록을 0으로 초기화
    Object.keys(MOOD_TAGS_META).forEach(tag => {
        tagCounts[tag] = 0;
    });

    let totalTagVotesCount = 0;
    movieReviews.forEach(r => {
        r.tags.forEach(tag => {
            if (tagCounts[tag] !== undefined) {
                tagCounts[tag]++;
                totalTagVotesCount++;
            }
        });
    });

    // 각 감정별 득표율 계산 (해당 감정에 투표한 사람 수 / 전체 리뷰 수)
    const tagPercentages = {};
    Object.keys(MOOD_TAGS_META).forEach(tag => {
        tagPercentages[tag] = totalReviews > 0 ? Math.round((tagCounts[tag] / totalReviews) * 100) : 0;
    });

    // 가장 많이 투표된 상위 태그 추출 (투표수 기준 정렬)
    const sortedTags = Object.keys(tagCounts)
        .filter(tag => tagCounts[tag] > 0)
        .sort((a, b) => tagCounts[b] - tagCounts[a]);

    return {
        totalReviews,
        avgRating,
        tagCounts,
        tagPercentages,
        sortedTags // 정렬된 태그 리스트
    };
}

// 6. 메인 화면: 영화 그리드 렌더링
function renderMovieGrid() {
    const gridContainer = document.getElementById("movieGrid");
    gridContainer.innerHTML = "";

    // 현재 선택된 감정 필터링 적용
    // 만약 특정 감정이 필터링 중이라면, 해당 감정에 1표 이상 득표된 영화만 걸러냅니다.
    const filteredMovies = movieCatalog.filter(movie => {
        if (currentFilterMood === "all") return true;
        const stats = calculateMovieStats(movie.id);
        return stats.tagCounts[currentFilterMood] > 0;
    });

    if (filteredMovies.length === 0) {
        gridContainer.innerHTML = `<div class="no-reviews-msg" style="grid-column: 1/-1;">선택하신 감정(#${currentFilterMood})의 여운이 기록된 영화가 아직 없습니다. 첫 리뷰를 작성해 분위기를 입혀보세요!</div>`;
        return;
    }

    filteredMovies.forEach(movie => {
        const stats = calculateMovieStats(movie.id);
        
        // 카드 생성
        const card = document.createElement("div");
        card.className = "movie-card";
        card.id = `movie-card-${movie.id}`;
        card.setAttribute("tabindex", "0");
        
        // 상위 감정 태그 3개 배지 구성
        let tagsHtml = "";
        stats.sortedTags.slice(0, 3).forEach(tag => {
            const meta = MOOD_TAGS_META[tag];
            tagsHtml += `<span class="card-tag ${meta.class}">#${tag}</span>`;
        });
        if (tagsHtml === "") {
            tagsHtml = `<span class="card-tag" style="background: rgba(255,255,255,0.03); color: var(--text-muted);">#기록대기</span>`;
        }

        // 별점 렌더링 (Unicode Star)
        const filledStarsCount = Math.round(parseFloat(stats.avgRating));
        const starsHtml = "★".repeat(filledStarsCount) + "☆".repeat(5 - filledStarsCount);

        // 포스터 이미지 또는 그라데이션 플레이스홀더
        let posterHtml = "";
        if (movie.poster && movie.poster.trim() !== "") {
            posterHtml = `<img src="${movie.poster}" alt="${movie.title} 포스터" class="movie-poster" onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22300%22><rect width=%22100%%22 height=%22100%%22 fill=%22%2312131a%22/><text x=%2250%%22 y=%2250%%22 font-family=%22sans-serif%22 font-size=%2224%22 fill=%22%23ffffff%22 text-anchor=%22middle%22>${movie.title.substring(0,2)}</text></svg>'">`;
        } else {
            posterHtml = `
                <div class="movie-poster-placeholder" style="background: linear-gradient(135deg, #1e1b4b 0%, #311042 100%); width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 1.5rem; text-align: center;">
                    <div style="font-size: 2.5rem; margin-bottom: 0.5rem; filter: drop-shadow(0 2px 5px rgba(0,0,0,0.5));">🎬</div>
                    <div style="font-size: 1rem; font-weight: 700; color: #fff; line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; word-break: keep-all;">${movie.title}</div>
                </div>
            `;
        }

        card.innerHTML = `
            <div class="poster-container">
                ${posterHtml}
            </div>
            <div class="movie-card-info">
                <h3 class="movie-card-title">${movie.title}</h3>
                <div class="movie-card-meta">
                    <span class="movie-rating">
                        <span>${starsHtml}</span>
                        <span class="movie-rating-count">${stats.avgRating} (${stats.totalReviews})</span>
                    </span>
                    <span class="movie-card-year">${movie.year}</span>
                </div>
                <div class="movie-card-tags">
                    ${tagsHtml}
                </div>
            </div>
        `;

        // 카드 클릭 이벤트 (상세 팝업 모달 노출)
        card.addEventListener("click", () => openDetailModal(movie.id));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                openDetailModal(movie.id);
            }
        });

        gridContainer.appendChild(card);
    });
}

// 7. 상세 보기 모달 창 활성화
function openDetailModal(movieId) {
    currentMovieId = movieId;
    const movie = movieCatalog.find(m => m.id === movieId);
    if (!movie) return;

    const stats = calculateMovieStats(movieId);

    // 모달 내용 바인딩
    const detailPosterImg = document.getElementById("detailPoster");
    const posterWrapper = detailPosterImg.parentNode;
    
    // 기존 플레이스홀더 제거
    const existingPlaceholder = document.getElementById("detailPosterPlaceholder");
    if (existingPlaceholder) existingPlaceholder.remove();

    if (movie.poster && movie.poster.trim() !== "") {
        detailPosterImg.style.display = "block";
        detailPosterImg.src = movie.poster;
        detailPosterImg.alt = `${movie.title} 포스터`;
    } else {
        detailPosterImg.style.display = "none";
        const placeholder = document.createElement("div");
        placeholder.id = "detailPosterPlaceholder";
        placeholder.className = "movie-poster-placeholder";
        placeholder.style.cssText = "background: linear-gradient(135deg, #1e1b4b 0%, #311042 100%); width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 2rem; text-align: center; aspect-ratio: 2/3;";
        placeholder.innerHTML = `
            <div style="font-size: 3.5rem; margin-bottom: 1rem;">🎬</div>
            <div style="font-size: 1.3rem; font-weight: 700; color: #fff; line-height: 1.4; word-break: keep-all;">${movie.title}</div>
        `;
        posterWrapper.appendChild(placeholder);
    }

    document.getElementById("detailTitle").innerText = movie.title;
    document.getElementById("detailMetaInfo").innerText = `${movie.director} 감독 • ${movie.year}년`;
    
    // 평균 평점 및 별표 노출
    const filledStarsCount = Math.round(parseFloat(stats.avgRating));
    document.getElementById("detailStarDisplay").innerText = "★".repeat(filledStarsCount) + "☆".repeat(5 - filledStarsCount);
    document.getElementById("detailAverageScore").innerText = stats.avgRating;
    document.getElementById("detailReviewCount").innerText = `리뷰 ${stats.totalReviews}개`;

    // 1) 감정/분위기 투표 분포 통계 바 렌더링
    const statsContainer = document.getElementById("moodStatsContainer");
    statsContainer.innerHTML = "";

    // 모든 9가지 감정에 대해 수치와 진행바 생성
    Object.keys(MOOD_TAGS_META).forEach(tag => {
        const meta = MOOD_TAGS_META[tag];
        const percentage = stats.tagPercentages[tag];
        const count = stats.tagCounts[tag];

        const row = document.createElement("div");
        row.className = "mood-stat-row";
        row.innerHTML = `
            <div class="mood-stat-info">
                <span class="stat-label">#${tag} (${count}명)</span>
                <span class="stat-percentage" style="color: var(--tag-${meta.class.split('-')[1]})">${percentage}%</span>
            </div>
            <div class="mood-progress-bg">
                <div class="mood-progress-fill ${meta.fillClass}" style="width: 0%"></div>
            </div>
        `;
        statsContainer.appendChild(row);

        // 부드러운 애니메이션 효과를 위해 시간차를 주고 폭을 설정합니다.
        setTimeout(() => {
            const fillBar = row.querySelector(".mood-progress-fill");
            if (fillBar) fillBar.style.width = `${percentage}%`;
        }, 80);
    });

    // 2) 등록된 리뷰 목록 렌더링
    renderReviewsList(movieId);

    // 상세 모달 레이어 표시
    document.getElementById("detailModalOverlay").classList.add("active");
    document.body.style.overflow = "hidden"; // 배경 스크롤 방지
}

// 8. 상세 모달 내 리뷰 서브리스트 렌더링
function renderReviewsList(movieId) {
    const reviewsContainer = document.getElementById("reviewsScrollArea");
    reviewsContainer.innerHTML = "";

    const movieReviews = reviews
        .filter(r => r.movieId === movieId)
        .sort((a, b) => new Date(b.date) - new Date(a.date)); // 최신 리뷰가 위로

    if (movieReviews.length === 0) {
        reviewsContainer.innerHTML = `<div class="no-reviews-msg">아직 남겨진 여운이 없습니다.<br>첫 리뷰어가 되어 당신만의 기억을 새겨주세요.</div>`;
        return;
    }

    movieReviews.forEach(rev => {
        const itemCard = document.createElement("div");
        itemCard.className = "review-item-card";

        const starsHtml = "★".repeat(rev.rating) + "☆".repeat(5 - rev.rating);
        
        let tagsHtml = "";
        rev.tags.forEach(tag => {
            const meta = MOOD_TAGS_META[tag];
            if (meta) {
                tagsHtml += `<span class="card-tag ${meta.class}">#${tag}</span>`;
            }
        });

        itemCard.innerHTML = `
            <div class="review-item-header">
                <span class="review-item-stars">${starsHtml}</span>
                <span class="review-item-date">${rev.date}</span>
            </div>
            <div class="review-item-tags">
                ${tagsHtml}
            </div>
            <div class="review-item-content">${escapeHTML(rev.content)}</div>
        `;

        reviewsContainer.appendChild(itemCard);
    });
}

// 9. 리뷰 작성 모달 창 활성화
function openWriteReviewModal() {
    const movie = movieCatalog.find(m => m.id === currentMovieId);
    if (!movie) return;

    // 작성 폼 상태 초기화
    document.getElementById("writeModalMovieTitle").innerText = `[${movie.title}] 분위기 기록`;
    
    // 별점 폼 해제
    const starRadios = document.querySelectorAll(".star-input");
    starRadios.forEach(radio => radio.checked = false);

    // 감정 체크박스 해제
    const tagCheckboxes = document.querySelectorAll(".tag-checkbox");
    tagCheckboxes.forEach(cb => cb.checked = false);

    // 텍스트 영역 초기화
    document.getElementById("txtReviewContent").value = "";
    document.getElementById("lblCharCount").innerText = "0/100";

    // 작성 모달 표시
    document.getElementById("writeModalOverlay").classList.add("active");
}

// 10. 새로운 리뷰 등록 처리
function submitReview() {
    // 1) 별점 값 추출 및 검증 (Step 2)
    const checkedRatingInput = document.querySelector('input[name="rating"]:checked');
    if (!checkedRatingInput) {
        alert("이 영화의 분위기 점수(별점)를 1점에서 5점 사이로 선택해주세요.");
        return;
    }
    const ratingValue = parseInt(checkedRatingInput.value);

    // 2) 선택된 감정 태그 수집 및 검증 (Step 3)
    const selectedTags = [];
    const checkedTagInputs = document.querySelectorAll(".tag-checkbox:checked");
    checkedTagInputs.forEach(cb => {
        selectedTags.push(cb.value);
    });

    if (selectedTags.length === 0) {
        alert("최소 한 개의 감정/분위기 해시태그를 선택해주세요.");
        return;
    }

    // 3) 텍스트 평 검사 (Step 4)
    const textReview = document.getElementById("txtReviewContent").value.trim();
    if (!textReview) {
        alert("영화를 보고 느낀 점이나 떠오른 생각을 한 줄 평으로 입력해주세요.");
        return;
    }

    // 4) 리뷰 저장 데이터 생성
    const today = new Date();
    const formattedDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    const newReview = {
        id: "rev_" + Date.now(),
        movieId: currentMovieId,
        rating: ratingValue,
        tags: selectedTags,
        content: textReview,
        date: formattedDate
    };

    // 5) 상태 추가 및 로컬스토리지 동기화 (Step 5)
    reviews.push(newReview);
    localStorage.setItem("filmood_reviews", JSON.stringify(reviews));

    // 6) 모달 UI 닫기 및 통계/목록 실시간 화면 갱신
    document.getElementById("writeModalOverlay").classList.remove("active");
    
    // 상세 모달 내 통계 및 리뷰 리스트 즉시 갱신
    const stats = calculateMovieStats(currentMovieId);
    
    // 평균 평점 재반영
    const filledStarsCount = Math.round(parseFloat(stats.avgRating));
    document.getElementById("detailStarDisplay").innerText = "★".repeat(filledStarsCount) + "☆".repeat(5 - filledStarsCount);
    document.getElementById("detailAverageScore").innerText = stats.avgRating;
    document.getElementById("detailReviewCount").innerText = `리뷰 ${stats.totalReviews}개`;

    // 진행 바 재계산 렌더링
    const statsContainer = document.getElementById("moodStatsContainer");
    statsContainer.innerHTML = "";
    Object.keys(MOOD_TAGS_META).forEach(tag => {
        const meta = MOOD_TAGS_META[tag];
        const percentage = stats.tagPercentages[tag];
        const count = stats.tagCounts[tag];

        const row = document.createElement("div");
        row.className = "mood-stat-row";
        row.innerHTML = `
            <div class="mood-stat-info">
                <span class="stat-label">#${tag} (${count}명)</span>
                <span class="stat-percentage" style="color: var(--tag-${meta.class.split('-')[1]})">${percentage}%</span>
            </div>
            <div class="mood-progress-bg">
                <div class="mood-progress-fill ${meta.fillClass}" style="width: ${percentage}%"></div>
            </div>
        `;
        statsContainer.appendChild(row);
    });

    // 리뷰 리스트 즉시 갱신
    renderReviewsList(currentMovieId);

    // 메인 홈 화면의 그리드 상태도 즉시 갱신 (평균 별점 및 상위 감정 배지 반영)
    renderMovieGrid();
    
    // 작성 완료 성공 알림 (자연스러운 알림 창 제공)
    alert("소중한 감정의 흔적이 정상적으로 등록되었습니다!");
}

// 10.5. 새 영화 등록 모달 제어 및 서브밋
function openAddMovieModal() {
    document.getElementById("addMovieTitle").value = "";
    document.getElementById("addMovieDirector").value = "";
    document.getElementById("addMovieYear").value = "";
    document.getElementById("addMoviePosterUrl").value = "";
    document.getElementById("addMovieDescription").value = "";
    document.getElementById("addMovieModalOverlay").classList.add("active");
}

function submitAddMovie() {
    const title = document.getElementById("addMovieTitle").value.trim();
    const director = document.getElementById("addMovieDirector").value.trim();
    const yearInput = document.getElementById("addMovieYear").value.trim();
    const poster = document.getElementById("addMoviePosterUrl").value.trim();
    const description = document.getElementById("addMovieDescription").value.trim();

    if (!title || !director || !yearInput) {
        alert("영화 제목, 감독, 개봉 연도는 필수 입력 항목입니다.");
        return;
    }

    const year = parseInt(yearInput);
    if (isNaN(year) || year < 1800 || year > 2100) {
        alert("개봉 연도는 1800년에서 2100년 사이의 올바른 연도를 적어주세요.");
        return;
    }

    const newMovie = {
        id: Date.now(),
        title: title,
        director: director,
        year: year,
        poster: poster,
        description: description || "따뜻하고 섬세한 감정을 지닌 이 영화의 첫 흔적을 기록해 보세요."
    };

    movieCatalog.push(newMovie);
    localStorage.setItem("filmood_catalog", JSON.stringify(movieCatalog));

    document.getElementById("addMovieModalOverlay").classList.remove("active");
    renderMovieGrid();
    alert(`'${title}' 영화가 새롭게 등록되었습니다!`);
}

// 10.8. 영화 및 관련 리뷰 데이터 일괄 삭제
function deleteMovie() {
    if (!currentMovieId) return;
    const movie = movieCatalog.find(m => m.id === currentMovieId);
    if (!movie) return;

    const isConfirmed = confirm(`'${movie.title}' 영화와 관련 리뷰를 모두 삭제하시겠습니까?\n이 작업은 되돌릴 수 없습니다.`);
    if (!isConfirmed) return;

    // 카탈로그에서 제외
    movieCatalog = movieCatalog.filter(m => m.id !== currentMovieId);
    localStorage.setItem("filmood_catalog", JSON.stringify(movieCatalog));

    // 해당 영화 관련 리뷰 전부 삭제 (로컬스토리지 정리)
    reviews = reviews.filter(r => r.movieId !== currentMovieId);
    localStorage.setItem("filmood_reviews", JSON.stringify(reviews));

    // 상세 모달 레이어 닫기
    document.getElementById("detailModalOverlay").classList.remove("active");
    document.body.style.overflow = "";

    // 상태 초기화 및 메인 화면 재그리기
    currentMovieId = null;
    renderMovieGrid();
    alert(`영화와 모든 흔적이 안전하게 삭제되었습니다.`);
}

// 11. 이벤트 리스너 바인딩
function setupEventListeners() {
    // 상세 모달 닫기
    document.getElementById("btnDetailClose").addEventListener("click", () => {
        document.getElementById("detailModalOverlay").classList.remove("active");
        document.body.style.overflow = ""; // 스크롤 복원
        currentMovieId = null;
    });

    // 영화 삭제 버튼 클릭
    document.getElementById("btnDeleteMovie").addEventListener("click", deleteMovie);

    // 상세 모달 오버레이 영역 클릭 시 닫기
    document.getElementById("detailModalOverlay").addEventListener("click", (e) => {
        if (e.target === document.getElementById("detailModalOverlay")) {
            document.getElementById("detailModalOverlay").classList.remove("active");
            document.body.style.overflow = "";
            currentMovieId = null;
        }
    });

    // 리뷰 작성 모달 열기 트리거
    document.getElementById("btnTriggerWriteReview").addEventListener("click", openWriteReviewModal);

    // 리뷰 작성 모달 닫기
    document.getElementById("btnWriteClose").addEventListener("click", () => {
        document.getElementById("writeModalOverlay").classList.remove("active");
    });

    // 리뷰 작성 모달 오버레이 영역 클릭 시 닫기
    document.getElementById("writeModalOverlay").addEventListener("click", (e) => {
        if (e.target === document.getElementById("writeModalOverlay")) {
            document.getElementById("writeModalOverlay").classList.remove("active");
        }
    });

    // 텍스트 필드 한 줄 평 글자 수 실시간 카운터
    const textarea = document.getElementById("txtReviewContent");
    textarea.addEventListener("input", () => {
        const count = textarea.value.length;
        document.getElementById("lblCharCount").innerText = `${count}/100`;
    });

    // 리뷰 등록 버튼 클릭
    document.getElementById("btnSubmitReview").addEventListener("click", submitReview);

    // 새 영화 추가 모달 열기 트리거
    document.getElementById("btnTriggerAddMovie").addEventListener("click", openAddMovieModal);

    // 영화 추가 모달 닫기
    document.getElementById("btnAddMovieClose").addEventListener("click", () => {
        document.getElementById("addMovieModalOverlay").classList.remove("active");
    });

    // 영화 추가 모달 오버레이 영역 클릭 시 닫기
    document.getElementById("addMovieModalOverlay").addEventListener("click", (e) => {
        if (e.target === document.getElementById("addMovieModalOverlay")) {
            document.getElementById("addMovieModalOverlay").classList.remove("active");
        }
    });

    // 영화 등록 버튼 클릭
    document.getElementById("btnSubmitAddMovie").addEventListener("click", submitAddMovie);

    // 로고 클릭 시 필터링 초기화 및 메인 복구
    document.getElementById("logoLink").addEventListener("click", (e) => {
        e.preventDefault();
        setMoodFilter("all");
    });

    // 감정 필터 태그 버튼 바 클릭 바인딩
    const filterContainer = document.getElementById("moodFilterContainer");
    filterContainer.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;

        const mood = btn.dataset.mood;
        setMoodFilter(mood);
    });
}

// 12. 감정별 필터링 컨트롤
function setMoodFilter(mood) {
    currentFilterMood = mood;

    // 활성 상태 버튼 하이라이트 전환
    const buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach(btn => {
        if (btn.dataset.mood === mood) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    // 그리드 리렌더링
    renderMovieGrid();
}

// HTML 엔티티 이스케이프 함수 (XSS 방지 및 텍스트 보호)
function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

// 13. DOM 로드 완료 후 실행
document.addEventListener("DOMContentLoaded", () => {
    initData();
    setupEventListeners();
    renderMovieGrid();
});
