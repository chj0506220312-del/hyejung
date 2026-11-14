/**
 * 죠죠의 기묘한 모험 웹 애플리케이션 로직
 */

document.addEventListener('DOMContentLoaded', () => {
  // 상태
  let currentPartId = 1;
  let currentRoleFilter = 'all';
  let searchQuery = '';
  let searchScope = 'current'; // 'current' or 'all'

  // DOM 요소 캐싱
  const partsTabContainer = document.getElementById('parts-tab-container');
  const partHeaderContainer = document.getElementById('part-header-container');
  const synopsisContainer = document.getElementById('synopsis-container');
  const charactersGrid = document.getElementById('characters-grid');
  const characterCountBadge = document.getElementById('character-count-badge');
  const roleFilterBtns = document.querySelectorAll('.role-filter-btn');
  const searchInput = document.getElementById('character-search-input');
  const searchScopeSelect = document.getElementById('search-scope-select');
  const characterModal = document.getElementById('character-modal');
  const modalContent = document.getElementById('modal-content');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const randomQuoteBtn = document.getElementById('random-quote-btn');
  const quoteDisplay = document.getElementById('quote-display');
  const quoteSpeaker = document.getElementById('quote-speaker');
  const quotePart = document.getElementById('quote-part');
  const quizModal = document.getElementById('quiz-modal');
  const openQuizBtn = document.getElementById('open-quiz-btn');
  const closeQuizBtn = document.getElementById('close-quiz-btn');
  const quizBody = document.getElementById('quiz-body');

  // 스탯 비율 매핑 함수 (A: 95%, B: 75%, C: 55%, D: 35%, E: 15%, S/EX: 100%, 기타: 50%)
  const getStatPercent = (val) => {
    switch (val) {
      case 'EX': case 'S': return 100;
      case 'A': return 90;
      case 'B': return 72;
      case 'C': return 54;
      case 'D': return 36;
      case 'E': return 18;
      case 'None': case 'Unknown': case 'None(무한)': case '무한(가속)': return 100;
      default: return 50;
    }
  };

  const getStatColor = (val) => {
    switch (val) {
      case 'EX': case 'S': return 'bg-amber-400';
      case 'A': return 'bg-purple-500';
      case 'B': return 'bg-blue-500';
      case 'C': return 'bg-emerald-500';
      case 'D': return 'bg-slate-400';
      case 'E': return 'bg-slate-600';
      default: return 'bg-yellow-500';
    }
  };

  // 1. 파트 탭 렌더링
  const renderPartTabs = () => {
    partsTabContainer.innerHTML = '';
    JOJO_DATA.parts.forEach(part => {
      const isActive = part.id === currentPartId;
      const btn = document.createElement('button');
      btn.className = `part-tab-btn flex flex-col items-center justify-center p-3 sm:px-5 sm:py-3 rounded-xl border text-sm font-bold transition-all duration-200 ${
        isActive
          ? `active bg-slate-800 text-white ${part.cardBorder} shadow-lg scale-105`
          : 'bg-slate-900/80 text-gray-400 border-slate-700/60 hover:text-white hover:bg-slate-800/80 hover:border-slate-500'
      }`;
      btn.style.borderColor = isActive ? part.themeColor : '';

      btn.innerHTML = `
        <span class="text-xs px-2 py-0.5 rounded-full mb-1 ${part.badgeColor}">${part.number}</span>
        <span class="font-extrabold text-sm sm:text-base text-gray-100 whitespace-nowrap">${part.title}</span>
        <span class="text-[10px] text-gray-400 hidden md:inline-block">${part.englishTitle}</span>
      `;

      btn.addEventListener('click', () => {
        if (currentPartId !== part.id) {
          currentPartId = part.id;
          renderPartTabs();
          renderPartDetails();
          renderCharacters();
        }
      });

      partsTabContainer.appendChild(btn);
    });
  };

  // 2. 파트 상세 헤더 및 스토리 렌더링
  const renderPartDetails = () => {
    const part = JOJO_DATA.parts.find(p => p.id === currentPartId);
    if (!part) return;

    // 파트 헤더
    partHeaderContainer.innerHTML = `
      <div class="relative overflow-hidden rounded-2xl p-6 sm:p-8 bg-gradient-to-br ${part.gradient} border border-slate-700 shadow-2xl menacing-bg">
        <div class="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div class="flex items-center gap-3">
            <span class="px-3.5 py-1 rounded-full text-xs font-black tracking-wider uppercase ${part.badgeColor} shadow">
              ${part.number}
            </span>
            <span class="text-xs sm:text-sm text-gray-300 flex items-center gap-1.5">
              <i class="fa-regular fa-clock text-amber-400"></i> ${part.year}
            </span>
            <span class="text-xs sm:text-sm text-gray-300 flex items-center gap-1.5">
              <i class="fa-solid fa-location-dot text-rose-400"></i> ${part.setting}
            </span>
          </div>
          <div class="text-xs sm:text-sm font-semibold text-gray-200 bg-black/40 px-3 py-1.5 rounded-lg border border-white/10">
            <i class="fa-solid fa-tv text-cyan-400 mr-1.5"></i>${part.animationInfo}
          </div>
        </div>

        <div class="mt-2">
          <div class="text-xs font-bold uppercase tracking-widest text-gray-300 mb-1">${part.englishTitle} • ${part.japaneseTitle}</div>
          <h2 class="text-3xl sm:text-5xl font-black text-white font-jojo tracking-tight drop-shadow-md">
            ${part.title}
          </h2>
          <p class="mt-3 text-sm sm:text-base text-gray-200 font-medium italic border-l-4 border-amber-400 pl-3">
            "${part.catchphrase}"
          </p>
        </div>

        <!-- 핵심 시스템 및 테마곡 뱃지 카드 -->
        <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-black/50 backdrop-blur-md rounded-xl p-4 border border-white/10">
            <div class="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
              <i class="fa-solid fa-bolt"></i> 핵심 배틀 메커니즘
            </div>
            <h4 class="text-sm font-bold text-white">${part.powerSystem.name}</h4>
            <p class="text-xs text-gray-300 mt-1 leading-relaxed">${part.powerSystem.desc}</p>
          </div>

          <div class="bg-black/50 backdrop-blur-md rounded-xl p-4 border border-white/10">
            <div class="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
              <i class="fa-solid fa-music"></i> 대표 음악 & OST
            </div>
            <div class="text-xs text-gray-200 mb-1">
              <span class="font-bold text-amber-300">OP:</span> ${part.musicInfo.op}
            </div>
            <div class="text-xs text-gray-200">
              <span class="font-bold text-cyan-300">ED:</span> ${part.musicInfo.ed}
            </div>
          </div>
        </div>

        <!-- 흥미로운 비하인드 트리비아 -->
        <div class="mt-4 bg-slate-900/70 rounded-xl p-3 sm:p-4 border border-slate-700/80">
          <div class="text-xs font-bold text-pink-400 mb-2 flex items-center gap-1.5">
            <i class="fa-solid fa-lightbulb"></i> 죠죠러를 위한 비하인드 & 오마주 트리비아
          </div>
          <ul class="text-xs text-gray-300 space-y-1 list-disc list-inside">
            ${part.trivia.map(t => `<li>${t}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;

    // 스토리 요약
    synopsisContainer.innerHTML = `
      <div class="comic-box p-6 sm:p-8">
        <div class="flex items-center justify-between mb-4 pb-3 border-b border-slate-700">
          <h3 class="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
            <i class="fa-solid fa-book-open text-amber-400"></i> ${part.title} 전체 줄거리 요약
          </h3>
          <span class="text-xs font-medium text-gray-400 bg-slate-800 px-2.5 py-1 rounded">
            기승전결 가이드
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-slate-900/60 p-4 rounded-xl border border-slate-700/60">
            <div class="flex items-center gap-2 mb-2 text-blue-400 font-bold text-sm">
              <span class="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-xs">1</span>
              도입부 (발단)
            </div>
            <p class="text-xs sm:text-sm text-gray-300 leading-relaxed">${part.synopsis.intro}</p>
          </div>

          <div class="bg-slate-900/60 p-4 rounded-xl border border-slate-700/60">
            <div class="flex items-center gap-2 mb-2 text-purple-400 font-bold text-sm">
              <span class="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center text-xs">2</span>
              전개 및 위기
            </div>
            <p class="text-xs sm:text-sm text-gray-300 leading-relaxed">${part.synopsis.development}</p>
          </div>

          <div class="bg-slate-900/60 p-4 rounded-xl border border-slate-700/60">
            <div class="flex items-center gap-2 mb-2 text-rose-400 font-bold text-sm">
              <span class="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-xs">3</span>
              절정 및 결말 (스포일러 주의)
            </div>
            <p class="text-xs sm:text-sm text-gray-300 leading-relaxed">${part.synopsis.climax}</p>
          </div>
        </div>
      </div>
    `;
  };

  // 3. 캐릭터 목록 렌더링
  const renderCharacters = () => {
    let list = [];

    if (searchScope === 'all') {
      // 모든 부에서 캐릭터 수집
      JOJO_DATA.parts.forEach(part => {
        part.characters.forEach(char => {
          list.push({ ...char, partNumber: part.number, partTitle: part.title, partColor: part.themeColor });
        });
      });
    } else {
      // 현재 부에서만 수집
      const currentPart = JOJO_DATA.parts.find(p => p.id === currentPartId);
      if (currentPart) {
        list = currentPart.characters.map(char => ({
          ...char,
          partNumber: currentPart.number,
          partTitle: currentPart.title,
          partColor: currentPart.themeColor
        }));
      }
    }

    // 역할 필터 적용
    if (currentRoleFilter !== 'all') {
      list = list.filter(c => c.role === currentRoleFilter);
    }

    // 검색어 필터 적용 (이름, 원어이름, 능력명, 설명, 명대사, 모티프)
    if (searchQuery.trim() !== '') {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(c => 
        c.name.toLowerCase().includes(q) ||
        c.origName.toLowerCase().includes(q) ||
        c.ability.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.quote.toLowerCase().includes(q) ||
        c.musicHomage.toLowerCase().includes(q) ||
        c.partTitle.toLowerCase().includes(q)
      );
    }

    // 개수 배지 업데이트
    characterCountBadge.textContent = `${list.length}명 표시`;

    // 렌더링
    charactersGrid.innerHTML = '';
    if (list.length === 0) {
      charactersGrid.innerHTML = `
        <div class="col-span-full py-16 text-center text-gray-400 bg-slate-900/50 rounded-2xl border border-dashed border-slate-700">
          <i class="fa-solid fa-ghost text-4xl mb-3 text-slate-600"></i>
          <p class="text-base font-semibold">조건에 일치하는 등장인물이 없습니다.</p>
          <p class="text-xs text-gray-500 mt-1">검색어를 변경하거나 필터를 초기화해 보세요.</p>
        </div>
      `;
      return;
    }

    list.forEach(char => {
      const card = document.createElement('div');
      card.className = 'comic-box group cursor-pointer flex flex-col justify-between overflow-hidden relative border-t-4';
      card.style.borderTopColor = char.partColor || '#8b5cf6';

      // 역할 배지 클래스
      let roleClass = 'role-badge-ally';
      if (char.role === 'protagonist') roleClass = 'role-badge-protagonist';
      if (char.role === 'antagonist') roleClass = 'role-badge-antagonist';
      if (char.role === 'supporting') roleClass = 'role-badge-supporting';

      card.innerHTML = `
        <div class="p-5 flex-1">
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="jojo-tag ${roleClass}">
              ${char.roleLabel}
            </span>
            <span class="text-[11px] font-bold text-gray-400 bg-slate-800/80 px-2 py-0.5 rounded">
              ${char.partNumber}
            </span>
          </div>

          <div class="mb-3">
            <h4 class="text-xl font-black text-white group-hover:text-amber-400 transition-colors">
              ${char.name}
            </h4>
            <p class="text-xs text-gray-400 truncate">${char.origName}</p>
          </div>

          <!-- 스탠드 및 능력 요약 -->
          <div class="bg-slate-900/80 rounded-lg p-3 mb-3 border border-slate-800">
            <div class="text-[11px] font-bold text-purple-400 mb-0.5 flex items-center justify-between">
              <span><i class="fa-solid fa-bolt mr-1"></i> ${char.abilityType}</span>
            </div>
            <div class="text-sm font-extrabold text-gray-100">${char.ability}</div>
            <p class="text-xs text-gray-400 mt-1 line-clamp-2">${char.abilityDesc}</p>
          </div>

          <!-- 캐릭터 설명 요약 -->
          <p class="text-xs text-gray-300 leading-relaxed line-clamp-3 mb-3">
            ${char.description}
          </p>

          <!-- 명대사 말풍선 -->
          <div class="speech-bubble text-xs italic text-amber-200/90 font-medium line-clamp-2">
            "${char.quote}"
          </div>
        </div>

        <div class="px-5 py-3 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between text-xs text-gray-400">
          <span class="truncate max-w-[180px]">
            <i class="fa-solid fa-compact-disc text-pink-400 mr-1"></i> ${char.musicHomage}
          </span>
          <span class="text-amber-400 font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
            상세 스탯 <i class="fa-solid fa-chevron-right text-[10px]"></i>
          </span>
        </div>
      `;

      card.addEventListener('click', () => {
        openCharacterModal(char);
      });

      charactersGrid.appendChild(card);
    });
  };

  // 4. 캐릭터 모달 팝업
  const openCharacterModal = (char) => {
    let roleClass = 'role-badge-ally';
    if (char.role === 'protagonist') roleClass = 'role-badge-protagonist';
    if (char.role === 'antagonist') roleClass = 'role-badge-antagonist';
    if (char.role === 'supporting') roleClass = 'role-badge-supporting';

    const stats = char.stats || { power: 'C', speed: 'C', range: 'C', durability: 'C', precision: 'C', potential: 'C' };

    modalContent.innerHTML = `
      <div class="p-6 sm:p-8 modal-content-anim">
        <!-- 상단 헤더 -->
        <div class="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-700">
          <div>
            <div class="flex items-center gap-2 mb-1.5">
              <span class="jojo-tag ${roleClass}">${char.roleLabel}</span>
              <span class="text-xs font-bold text-gray-400 bg-slate-800 px-2.5 py-0.5 rounded">${char.partNumber} • ${char.partTitle}</span>
            </div>
            <h3 class="text-2xl sm:text-3xl font-black text-white font-jojo tracking-wide">
              ${char.name}
            </h3>
            <p class="text-xs sm:text-sm text-gray-400">${char.origName}</p>
          </div>
          <button id="modal-inner-close" class="text-gray-400 hover:text-white text-xl p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <!-- 본문 그리드 -->
        <div class="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- 좌측: 능력 및 스탯 분석 -->
          <div class="space-y-4">
            <div class="bg-slate-900 p-4 rounded-xl border border-slate-700">
              <div class="text-xs font-bold text-purple-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                <span><i class="fa-solid fa-dna mr-1"></i> 능력 / 스탠드</span>
                <span class="text-gray-400">${char.abilityType}</span>
              </div>
              <h4 class="text-lg font-black text-white text-glow-purple">${char.ability}</h4>
              <p class="text-xs sm:text-sm text-gray-300 mt-2 leading-relaxed">${char.abilityDesc}</p>
            </div>

            <!-- 스탠드 능력치 레이더 바 -->
            <div class="bg-slate-900 p-4 rounded-xl border border-slate-700">
              <h5 class="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center justify-between">
                <span><i class="fa-solid fa-chart-simple mr-1"></i> 스탠드 & 전투 능력치 파라미터</span>
                <span class="text-[10px] text-gray-400">A(최상) ~ E(최하)</span>
              </h5>
              <div class="space-y-2.5">
                <div>
                  <div class="flex justify-between text-xs mb-1 font-bold">
                    <span class="text-gray-300">파괴력 (Destructive Power)</span>
                    <span class="rank-badge rank-${stats.power}">${stats.power}</span>
                  </div>
                  <div class="stat-bar"><div class="stat-fill ${getStatColor(stats.power)}" style="width: ${getStatPercent(stats.power)}%"></div></div>
                </div>
                <div>
                  <div class="flex justify-between text-xs mb-1 font-bold">
                    <span class="text-gray-300">스피드 (Speed)</span>
                    <span class="rank-badge rank-${stats.speed}">${stats.speed}</span>
                  </div>
                  <div class="stat-bar"><div class="stat-fill ${getStatColor(stats.speed)}" style="width: ${getStatPercent(stats.speed)}%"></div></div>
                </div>
                <div>
                  <div class="flex justify-between text-xs mb-1 font-bold">
                    <span class="text-gray-300">사정거리 (Range)</span>
                    <span class="rank-badge rank-${stats.range}">${stats.range}</span>
                  </div>
                  <div class="stat-bar"><div class="stat-fill ${getStatColor(stats.range)}" style="width: ${getStatPercent(stats.range)}%"></div></div>
                </div>
                <div>
                  <div class="flex justify-between text-xs mb-1 font-bold">
                    <span class="text-gray-300">지속력 (Durability)</span>
                    <span class="rank-badge rank-${stats.durability}">${stats.durability}</span>
                  </div>
                  <div class="stat-bar"><div class="stat-fill ${getStatColor(stats.durability)}" style="width: ${getStatPercent(stats.durability)}%"></div></div>
                </div>
                <div>
                  <div class="flex justify-between text-xs mb-1 font-bold">
                    <span class="text-gray-300">정밀동작성 (Precision)</span>
                    <span class="rank-badge rank-${stats.precision}">${stats.precision}</span>
                  </div>
                  <div class="stat-bar"><div class="stat-fill ${getStatColor(stats.precision)}" style="width: ${getStatPercent(stats.precision)}%"></div></div>
                </div>
                <div>
                  <div class="flex justify-between text-xs mb-1 font-bold">
                    <span class="text-gray-300">성장성 (Potential)</span>
                    <span class="rank-badge rank-${stats.potential}">${stats.potential}</span>
                  </div>
                  <div class="stat-bar"><div class="stat-fill ${getStatColor(stats.potential)}" style="width: ${getStatPercent(stats.potential)}%"></div></div>
                </div>
              </div>
            </div>
          </div>

          <!-- 우측: 캐릭터 서사 및 명대사 -->
          <div class="space-y-4 flex flex-col justify-between">
            <div class="bg-slate-900 p-5 rounded-xl border border-slate-700">
              <h5 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                <i class="fa-solid fa-user-ninja mr-1 text-cyan-400"></i> 작중 행적 및 캐릭터 소개
              </h5>
              <p class="text-xs sm:text-sm text-gray-200 leading-relaxed whitespace-pre-line">
                ${char.description}
              </p>
            </div>

            <!-- 시그니처 명대사 -->
            <div class="p-5 rounded-xl bg-gradient-to-r from-amber-950/40 via-purple-950/40 to-slate-900 border border-amber-500/30">
              <div class="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                <span><i class="fa-solid fa-quote-left mr-1"></i> 대표 시그니처 대사</span>
                <span class="text-[10px] text-gray-400">${char.quoteOrigin || ''}</span>
              </div>
              <p class="text-sm sm:text-base font-extrabold text-amber-200 italic mt-2">
                "${char.quote}"
              </p>
            </div>

            <!-- 음악 오마주 -->
            <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-700 flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center text-lg">
                <i class="fa-solid fa-compact-disc fa-spin"></i>
              </div>
              <div>
                <div class="text-[11px] font-bold text-gray-400 uppercase">이름 모티프 & 음악 오마주</div>
                <div class="text-sm font-bold text-white">${char.musicHomage}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    characterModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // 닫기 버튼 이벤트
    document.getElementById('modal-inner-close').addEventListener('click', closeCharacterModal);
  };

  const closeCharacterModal = () => {
    characterModal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  // 모달 배경 클릭 시 닫기
  characterModal.addEventListener('click', (e) => {
    if (e.target === characterModal) {
      closeCharacterModal();
    }
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeCharacterModal);
  }

  // 5. 역할 필터 버튼 이벤트
  roleFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      roleFilterBtns.forEach(b => {
        b.classList.remove('active', 'bg-amber-500', 'text-slate-900', 'font-black');
        b.classList.add('bg-slate-800', 'text-gray-300');
      });
      btn.classList.add('active', 'bg-amber-500', 'text-slate-900', 'font-black');
      btn.classList.remove('bg-slate-800', 'text-gray-300');

      currentRoleFilter = btn.dataset.role;
      renderCharacters();
    });
  });

  // 6. 검색 입력 이벤트
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCharacters();
  });

  searchScopeSelect.addEventListener('change', (e) => {
    searchScope = e.target.value;
    renderCharacters();
  });

  // 7. 명대사 룰렛 기능
  const spinRandomQuote = () => {
    const quotes = JOJO_DATA.iconicQuotes;
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const selected = quotes[randomIndex];

    quoteDisplay.parentElement.classList.remove('quote-spin');
    void quoteDisplay.parentElement.offsetWidth; // 트리거 리플로우
    quoteDisplay.parentElement.classList.add('quote-spin');

    quoteDisplay.textContent = `"${selected.quote}"`;
    quoteSpeaker.textContent = selected.character;
    quotePart.textContent = selected.part;
  };

  if (randomQuoteBtn) {
    randomQuoteBtn.addEventListener('click', spinRandomQuote);
  }

  // 8. 스탠드 진단 테스트 퀴즈 기능
  let currentQIndex = 0;
  let quizScores = { power: 0, trick: 0, support: 0, special: 0 };

  const renderQuizQuestion = () => {
    const qData = JOJO_DATA.standQuiz.questions[currentQIndex];
    if (!qData) {
      showQuizResult();
      return;
    }

    quizBody.innerHTML = `
      <div class="mb-4">
        <div class="flex items-center justify-between text-xs font-bold text-gray-400 mb-2">
          <span>QUESTION ${currentQIndex + 1} / ${JOJO_DATA.standQuiz.questions.length}</span>
          <span class="text-amber-400">${Math.round(((currentQIndex) / JOJO_DATA.standQuiz.questions.length) * 100)}% 완료</span>
        </div>
        <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
          <div class="bg-amber-400 h-full transition-all duration-300" style="width: ${((currentQIndex + 1) / JOJO_DATA.standQuiz.questions.length) * 100}%"></div>
        </div>
      </div>

      <h4 class="text-lg sm:text-xl font-bold text-white mb-6">
        ${qData.q}
      </h4>

      <div class="space-y-3">
        ${qData.options.map((opt, idx) => `
          <button class="quiz-opt-btn w-full text-left p-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-amber-400 transition-all text-sm font-semibold text-gray-200 hover:text-white flex items-center justify-between group" data-type="${opt.type}">
            <span>${opt.text}</span>
            <i class="fa-solid fa-arrow-right text-gray-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all"></i>
          </button>
        `).join('')}
      </div>
    `;

    document.querySelectorAll('.quiz-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.type;
        quizScores[type] = (quizScores[type] || 0) + 1;
        currentQIndex++;
        renderQuizQuestion();
      });
    });
  };

  const showQuizResult = () => {
    // 최고 득점 타입 찾기
    let bestType = 'power';
    let maxScore = -1;
    for (const [t, s] of Object.entries(quizScores)) {
      if (s > maxScore) {
        maxScore = s;
        bestType = t;
      }
    }

    const res = JOJO_DATA.standQuiz.results[bestType];

    quizBody.innerHTML = `
      <div class="text-center py-4">
        <div class="inline-block px-3 py-1 bg-amber-400/20 text-amber-400 rounded-full text-xs font-black uppercase mb-3">
          진단 결과: 당신의 수호령 스탠드
        </div>
        <h3 class="text-2xl sm:text-3xl font-black text-white text-glow-gold mb-1">
          ${res.standName}
        </h3>
        <p class="text-sm font-bold text-purple-400 mb-4">${res.type} (대표 본체: ${res.user})</p>

        <div class="speech-bubble inline-block text-base font-extrabold text-amber-300 italic mb-6">
          "${res.catchphrase}"
        </div>

        <p class="text-xs sm:text-sm text-gray-300 leading-relaxed bg-slate-900 p-4 rounded-xl border border-slate-700 mb-6 text-left">
          ${res.desc}
        </p>

        <button id="restart-quiz-btn" class="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl text-sm transition shadow-lg">
          <i class="fa-solid fa-rotate-right mr-1.5"></i> 다시 진단하기
        </button>
      </div>
    `;

    document.getElementById('restart-quiz-btn').addEventListener('click', () => {
      currentQIndex = 0;
      quizScores = { power: 0, trick: 0, support: 0, special: 0 };
      renderQuizQuestion();
    });
  };

  if (openQuizBtn) {
    openQuizBtn.addEventListener('click', () => {
      currentQIndex = 0;
      quizScores = { power: 0, trick: 0, support: 0, special: 0 };
      renderQuizQuestion();
      quizModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  }

  if (closeQuizBtn) {
    closeQuizBtn.addEventListener('click', () => {
      quizModal.classList.add('hidden');
      document.body.style.overflow = '';
    });
  }

  quizModal.addEventListener('click', (e) => {
    if (e.target === quizModal) {
      quizModal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  });

  // 초기 렌더링
  renderPartTabs();
  renderPartDetails();
  renderCharacters();
  spinRandomQuote();
});
