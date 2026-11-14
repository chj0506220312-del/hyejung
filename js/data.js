/**
 * 죠죠의 기묘한 모험 (JoJo's Bizarre Adventure) 1부 ~ 7부 종합 데이터베이스
 */

const JOJO_DATA = {
  parts: [
    {
      id: 1,
      number: "Part 1",
      title: "팬텀 블러드",
      englishTitle: "Phantom Blood",
      japaneseTitle: "ファントムブラッド",
      year: "1880년대",
      setting: "19세기 말 영국 대저택 및 윈드나이츠 로트",
      animationInfo: "2012년 방영 (1~9화) / david production",
      themeColor: "#3b82f6", // Royal Blue
      accentColor: "#1d4ed8",
      gradient: "from-blue-700 via-indigo-800 to-slate-900",
      cardBorder: "border-blue-500",
      badgeColor: "bg-blue-600 text-white",
      catchphrase: "피의 운명에 맞선 숭고한 인간 찬가와 황금의 정신의 태동",
      powerSystem: {
        name: "파문(波紋 / Hamon)의 호흡",
        desc: "특수한 호흡법을 통해 혈액 순환을 제어하여 태양빛과 동일한 파장의 생명 에너지를 발생시키는 고대 무술. 흡혈귀와 시생인을 소멸시키는 유일한 수단."
      },
      synopsis: {
        intro: "19세기 말 영국, 명문 죠스타 가문의 후계자 조나단 죠스타(죠죠)와 빈민가 출신으로 야망을 품고 입양된 디오 브란도가 의형제로 만나게 됩니다. 디오는 죠스타 가문의 재산을 독차지하기 위해 조나단을 집요하게 고립시키고 음모를 꾸밉니다.",
        development: "성인이 된 디오의 독살 음모를 밝혀낸 조나단. 궁지에 몰린 디오는 고대 아즈텍의 유물 '석가면'을 발동시켜 불로불사의 피에 굶주린 흡혈귀로 각성합니다. 불타오르는 죠스타 저택에서 간신히 디오를 격퇴한 조나단 앞에 파문의 도사 윌 A. 체펠리가 나타나 태양의 에너지를 다루는 '파문법'을 전수합니다.",
        climax: "체펠리의 숭고한 희생과 동료 스피드왜건의 지지 속에서, 조나단은 윈드나이츠 로트에서 부활한 디오와 사투를 벌여 그의 육체를 산산조각 냅니다. 하지만 살아남은 디오의 머리통이 신혼여행을 떠나는 조나단의 유람선을 습격하고, 조나단은 아내 에리나와 갓난아기를 탈출시킨 뒤 디오를 끌어안고 장렬한 최후를 맞이합니다."
      },
      musicInfo: {
        op: "죠죠 ~그 피의 운명~ (ジョジョ 〜その血の運命〜) - Tominaga TOMMY Hiroaki",
        ed: "Roundabout - Yes (프로그레시브 록의 전설 Yes의 명곡)"
      },
      trivia: [
        "죠죠의 기묘한 모험 전체의 모티브인 '인간 찬가'라는 주제 의식이 가장 순수하게 표현된 파트입니다.",
        "스피드왜건은 이후 재단을 설립하여 6부까지 죠스타 가문의 모든 싸움을 기술과 자금으로 전폭 지원하는 든든한 아군이 됩니다.",
        "록 밴드 오마주: 로버트 E.O. 스피드왜건(REO Speedwagon), 윌 A. 체펠리(Led Zeppelin), 다이어/스트레이초(Dire Straits)."
      ],
      characters: [
        {
          id: "jonathan",
          name: "조나단 죠스타",
          origName: "Jonathan Joestar / ジョナサン・ジョースター",
          role: "protagonist",
          roleLabel: "주인공 (초대 죠죠)",
          ability: "선도(파문) 질주 (Overdrive)",
          abilityType: "파문법 (Hamon)",
          abilityDesc: "신체 능력을 극대화하고 태양 광선과 같은 파문의 파동을 주먹에 실어 타격하는 파문의 호흡법. 줌 펀치, 선라이트 옐로 오버드라이브 등 구사.",
          stats: { power: "A", speed: "B", range: "D", durability: "A", precision: "C", potential: "A" },
          description: "진정한 영국 신사를 꿈꾸는 순수하고 정의로운 청년. 디오의 악랄한 괴롭힘 속에서도 기품과 용기를 잃지 않았으며, 인류를 위협하는 흡혈귀 디오를 막기 위해 목숨을 건 파문의 사투에 뛰어듭니다.",
          quote: "내 청춘은 디오와의 청춘! 이제부터 그 결말을 짓겠어!",
          quoteOrigin: "윈드나이츠 로트 최종 결전 직전",
          musicHomage: "가족 레스토랑 조나단(Jonathan's) + 비틀즈의 'Get Back' 속 조나단"
        },
        {
          id: "dio_part1",
          name: "디오 브란도",
          origName: "Dio Brando / ディオ・ブランドー",
          role: "antagonist",
          roleLabel: "숙적 / 흡혈귀",
          ability: "기화냉동법 & 공열안자경",
          abilityType: "흡혈귀의 신체 개조 능력",
          abilityDesc: "수분을 순식간에 기화시켜 접촉한 대상을 얼어붙게 만들어 파문의 전도를 차단하는 기화냉동법, 눈에서 고압 체액을 발사해 관통하는 공열안자경(스페이스 스플리터 브레이크 디렉트).",
          stats: { power: "A", speed: "A", range: "B", durability: "A", precision: "B", potential: "S" },
          description: "빈민가 출신으로 끝없는 지배욕과 야망을 지닌 악의 카리스마. '인간을 초월하겠다'며 석가면을 쓰고 흡혈귀가 되어 조나단과 죠스타 가문에게 100년에 걸친 기묘한 악연의 굴레를 씌웁니다.",
          quote: "네 녀석은 지금까지 먹은 빵의 개수를 기억하고 있나?",
          quoteOrigin: "체펠리가 얼마나 많은 사람의 피를 빨았냐고 묻자 비웃으며 던진 대사",
          musicHomage: "헤비메탈 보컬리스트 로니 제임스 디오(Ronnie James Dio) + 말론 브란도"
        },
        {
          id: "zeppeli_will",
          name: "윌 A. 체펠리",
          origName: "Will A. Zeppeli / ウィル・A・ツェペリ",
          role: "ally",
          roleLabel: "파문의 스승",
          ability: "파문 호흡법 & 파문 오버드라이브",
          abilityType: "파문 도사 (티베트 수련)",
          abilityDesc: "파문의 힘을 와인, 개구리, 물 등 다양한 매개체에 흘려보내며 신체 관절을 늘려 공격하는 줌 펀치와 태양 파동 기술의 창시적 전수자.",
          stats: { power: "B", speed: "B", range: "C", durability: "B", precision: "A", potential: "B" },
          description: "티베트의 톤페티 도사 밑에서 파문을 배운 파문의 달인. 자신의 끔찍한 죽음의 예언을 알고 있으면서도 석가면의 파괴와 인류 구원을 위해 조나단에게 마지막 궁극의 파문을 넘겨주고 장렬히 산화합니다.",
          quote: "용기란 공포를 아는 것! 공포를 나의 것으로 삼는 것이다!",
          quoteOrigin: "잭 더 리퍼와의 대결 중 조나단에게 가르침을 주며",
          musicHomage: "영국의 전설적인 하드록 밴드 레드 제플린(Led Zeppelin)"
        },
        {
          id: "speedwagon",
          name: "로버트 E. O. 스피드왜건",
          origName: "Robert E. O. Speedwagon / ロバート・E・O・スピードワゴン",
          role: "ally",
          roleLabel: "영원한 조력자 & 해설자",
          ability: "날카로운 칼날 모자 & 강철의 의리",
          abilityType: "빈민가 격투술 & 스피드왜건 재단",
          abilityDesc: "칼날이 장착된 중절모를 회전 투척하는 길거리 싸움꾼. 훗날 미국 텍사스에서 석유를 발굴해 거부가 된 뒤 '스피드왜건 재단'을 창립해 과학과 의학으로 죠스타 가문을 영원히 보좌함.",
          stats: { power: "C", speed: "C", range: "C", durability: "B", precision: "C", potential: "S" },
          description: "런던 오거 스트리트 출신의 불량배였으나 조나단의 고결한 마음에 감화되어 평생의 둘도 없는 친구이자 든든한 후원자가 된 죠죠 역사상 최고의 성자이자 감초.",
          quote: "이 스피드왜건은 쿨하게 떠나주지!",
          quoteOrigin: "병원에서 다친 조나단과 에리나의 재회를 방해하지 않기 위해 자리를 비켜주며",
          musicHomage: "미국의 록 밴드 REO 스피드웨건(REO Speedwagon)"
        }
      ]
    },
    {
      id: 2,
      number: "Part 2",
      title: "전투조류",
      englishTitle: "Battle Tendency",
      japaneseTitle: "戦闘潮流",
      year: "1938~1939년",
      setting: "미국 뉴욕, 멕시코, 이탈리아 로마, 스위스 생모리츠",
      animationInfo: "2012~2013년 방영 (10~26화) / david production",
      themeColor: "#10b981", // Emerald / Green
      accentColor: "#059669",
      gradient: "from-emerald-600 via-teal-800 to-slate-900",
      cardBorder: "border-emerald-500",
      badgeColor: "bg-emerald-600 text-white",
      catchphrase: "타고난 재치와 파문으로 태고의 어둠 '기둥 속 사내들'을 농락하라!",
      powerSystem: {
        name: "파문의 응용과 심리전 (야바위)",
        desc: "단순한 무술을 넘어 와이어, 클래커, 기름, 손가락 훼이크 등 주변의 온갖 사물과 상대의 심리를 역이용하는 두뇌 플레이 파문 격투."
      },
      synopsis: {
        intro: "1부로부터 50년 후인 1938년, 조나단의 손자 죠셉 죠스타는 타고난 천재적 파문 재능과 특유의 넉살, 사기적인 두뇌 회전을 지닌 청년으로 자랍니다. 멕시코 유적에서 석가면을 만들어낸 기원인 초고대 종족 '기둥 속 사내들'이 봉인에서 깨어나기 시작합니다.",
        development: "인류를 초월한 불사의 지배자 산타나, 와무우, 에시디시, 카즈. 죠셉은 체펠리의 손자 시저 체펠리와 만나 라이벌이자 둘도 없는 친구가 되고, 미모의 파문 사부 리사리사 밑에서 지옥의 파문 수련을 받습니다. 시저는 와무우와의 목숨을 건 사투 끝에 해독제 피어스를 죠셉에게 남기고 바위에 깔려 전사합니다.",
        climax: "카즈는 슈퍼 에이자의 적석과 석가면을 결합해 어떤 생명체로도 변할 수 있는 무결점의 '완전생물(Ultimate Thing)'로 진화합니다. 그 어떤 공격도 통하지 않던 절체절명의 순간, 죠셉은 볼케이노 분화의 에너지를 유도하여 카즈를 지구 밖 우주 공간으로 날려버리고, 카즈는 생각하기를 그만두게 됩니다."
      },
      musicInfo: {
        op: "BLOODY STREAM - Coda (세련된 재즈 훵크 명곡)",
        ed: "Roundabout - Yes"
      },
      trivia: [
        "죠셉의 전매특허 기술인 '너의 다음 대사는 ~(お前の次のセリフは)'는 죠죠 팬덤 최고의 유행어가 되었습니다.",
        "기둥 속 사내들의 이름은 80년대 유명 록 밴드(Kars = The Cars, Wamuu = Wham!, Esidisi = AC/DC, Santana = Santana)에서 유래했습니다.",
        "나치 군인이지만 압도적인 광기와 의리로 죠셉을 도운 루돌 폰 슈트로하임의 '독일의 과학력은 세계 제이이이일!'도 여기서 탄생했습니다."
      ],
      characters: [
        {
          id: "joseph_young",
          name: "죠셉 죠스타",
          origName: "Joseph Joestar / ジョセフ・ジョースター",
          role: "protagonist",
          roleLabel: "주인공 (2대 죠죠)",
          ability: "파문 클래커 볼레이 & 두뇌 야바위",
          abilityType: "파문 응용 & 심리전",
          abilityDesc: "강철 클래커에 파문을 실어 투척하거나, 실과 털실에 파문을 전도시키는 트릭키한 파문술. 위기 상황에서 상대의 심리를 꿰뚫고 '도망치기'를 전략으로 승화시키는 기발함.",
          stats: { power: "B", speed: "B", range: "C", durability: "A", precision: "B", potential: "A" },
          description: "조나단의 손자. 신사적이었던 할아버지와 달리 뻔뻔하고 유쾌하며 임기응변에 도가 튼 트릭스터. 하지만 가슴속에는 친구와 가족을 지키기 위한 진정한 황금의 정신을 품고 있습니다.",
          quote: "네 녀석의 다음 대사는 『이 자식, 설마 계산하고 있었던 거냐!』다!",
          quoteOrigin: "우주로 날아가는 카즈에게 마지막 심리적 일격을 가하며",
          musicHomage: "조지 해리슨(George Harrison) & 비틀즈"
        },
        {
          id: "caesar",
          name: "시저 안토니오 체펠리",
          origName: "Caesar Anthonio Zeppeli / シーザー・A・ツェペリ",
          role: "ally",
          roleLabel: "영혼의 라이벌이자 벗",
          ability: "샤본 런처 & 샤본 커터",
          abilityType: "비누 거품 파문술",
          abilityDesc: "특수 비눗물 장갑에서 발사되는 무수한 거품에 파문을 실어 렌즈처럼 빛을 굴절시키거나 면도날처럼 상대를 베어버리는 정밀 파문 기술.",
          stats: { power: "B", speed: "A", range: "B", durability: "B", precision: "A", potential: "B" },
          description: "체펠리 남작의 손자. 자존심이 세고 세련된 이탈리아 청년으로 처음엔 죠셉과 으르렁댔으나 피를 나눈 형제보다 깊은 우정을 쌓습니다. 체펠리 가문의 비극적인 운명대로 친구를 위해 목숨을 바칩니다.",
          quote: "내 마지막 파문이다! 받아다오, 죠죠!!",
          quoteOrigin: "와무우에게 치명상을 입고 자신의 피로 거품을 만들어 해독제를 죠셉에게 넘기며",
          musicHomage: "레드 제플린 + 율리우스 카이사르(Julius Caesar)"
        },
        {
          id: "lisa_lisa",
          name: "리사리사 (엘리자베스 죠스타)",
          origName: "Lisa Lisa / リサリサ",
          role: "ally",
          roleLabel: "파문의 스승 & 어머니",
          ability: "스네이크 머플러 파문 전도",
          abilityType: "파문 마스터",
          abilityDesc: "100% 사트라폴로지 실로 짠 특수 머플러에 파문을 전도시켜 생체 센서이자 무기로 휘두르는 최상위 파문술. 50세의 나이에도 20대의 외모를 유지하는 파문의 비결.",
          stats: { power: "A", speed: "A", range: "B", durability: "B", precision: "S", potential: "C" },
          description: "베네치아 에어 수플레나 섬의 파문 사범이자 죠셉의 친어머니. 조나단 사후 에리나의 품에서 자라 파문 전사로 성장했으며, 냉철하고 엄격한 카리스마로 죠셉과 시저를 단련시킵니다.",
          quote: "수련은 끝났다. 이제부터는 진짜 목숨을 건 싸움이다.",
          quoteOrigin: "지옥 승천 기둥 수련을 마친 죠셉과 시저에게",
          musicHomage: "80년대 미국 팝 밴드 '리사 리사 앤 컬트 잼(Lisa Lisa and Cult Jam)'"
        },
        {
          id: "kars",
          name: "카즈",
          origName: "Kars / カーズ",
          role: "antagonist",
          roleLabel: "최종 보스 / 기둥 속 사내들의 리더",
          ability: "빛의 모드 휘채활도 -> 완전생물(Ultimate Thing)",
          abilityType: "생체 변형 및 유전자 조작",
          abilityDesc: "팔다리에서 초고속으로 회전하는 빛의 칼날을 꺼내는 휘채활도. 에이자의 적석으로 각성한 뒤에는 모든 지구 생물의 능력을 자유자재로 구사하며 노화와 죽음을 극복함.",
          stats: { power: "EX", speed: "EX", range: "A", durability: "EX", precision: "EX", potential: "None (궁극)" },
          description: "1만 년 전 인류를 지배했던 초생명체의 수장. 동족마저 학살하면서까지 태양을 극복하고자 했던 냉혹한 야심가. 완벽한 신이 되었으나 죠셉의 야바위와 화산 폭발로 영원히 우주를 떠돌게 됩니다.",
          quote: "승리하면 장땡이다! 과정 따위 아무래도 좋아!",
          quoteOrigin: "리사리사를 속임수로 쓰러뜨린 후 비난하는 죠셉에게 일갈하며",
          musicHomage: "미국의 뉴웨이브 록 밴드 더 카스(The Cars)"
        },
        {
          id: "wamuu",
          name: "와무우",
          origName: "Wamuu / ワムウ",
          role: "antagonist",
          roleLabel: "전사의 긍지 / 바람의 전사",
          ability: "바람의 모드 & 신사풍(신의 모래폭풍)",
          abilityType: "대기 조작 및 체술",
          abilityDesc: "양팔을 고속 회전시켜 거대한 진공 돌풍을 일으키는 필살기 '신의 모래폭풍(神砂嵐)'과 자신의 몸을 투명하게 만드는 최종 오의 혼자삼식.",
          stats: { power: "A", speed: "A", range: "B", durability: "A", precision: "B", potential: "A" },
          description: "싸움과 강자에 대한 숭고한 경의를 가진 순수한 무인. 적으로 만난 시저와 죠셉의 용기를 인정하고 정정당당하게 싸워 전사로서 아름다운 최후를 맞이합니다.",
          quote: "너는 내게 있어 태양과도 같은 존재였다, 죠죠...",
          quoteOrigin: "전차 결투에서 패배한 후 머리만 남은 채 죠셉의 경의를 받으며 소멸할 때",
          musicHomage: "영국의 팝 듀오 왬!(Wham!)"
        },
        {
          id: "stroheim",
          name: "루돌 폰 슈트로하임",
          origName: "Rudol von Stroheim / ルドル・フォン・シュトロハイム",
          role: "ally",
          roleLabel: "사이보그 군인 & 최고의 원군",
          ability: "중기관총 내장 사이보그 바디 & 자외선 조사 장치",
          abilityType: "독일 과학의 기술력",
          abilityDesc: "산타나와의 자폭 후 사이보그로 부활. 분당 600발의 철갑탄을 쏘는 흉부 기관총과 흡혈귀 및 기둥의 사내를 구워버리는 소형 자외선 조사기 탑재.",
          stats: { power: "A", speed: "B", range: "B", durability: "A", precision: "C", potential: "B" },
          description: "조국 독일을 맹목적으로 사랑하는 나치 장교였으나, 인류의 위기 앞에 죠셉과 협력하여 온몸을 아끼지 않고 돌진하는 압도적인 마이페이스 캐릭터.",
          quote: "독일의 과학력은 세계 제이이이이일(世界一)!!",
          quoteOrigin: "기계 신체로 부활하여 카즈의 앞을 가로막으며 포효하는 명장면",
          musicHomage: "영화감독 에리히 폰 슈트로하임(Erich von Stroheim)"
        }
      ]
    },
    {
      id: 3,
      number: "Part 3",
      title: "스타더스트 크루세이더즈",
      englishTitle: "Stardust Crusaders",
      japaneseTitle: "スターダ스트クルセイダース",
      year: "1987~1989년",
      setting: "일본 도쿄에서 홍콩, 싱가포르, 인도, 이집트 카이로까지 50일간의 여정",
      animationInfo: "2014~2015년 방영 (총 48화) / david production",
      themeColor: "#8b5cf6", // Purple / Violet
      accentColor: "#6d28d9",
      gradient: "from-purple-700 via-violet-900 to-slate-900",
      cardBorder: "border-purple-500",
      badgeColor: "bg-purple-600 text-white",
      catchphrase: "'스탠드(Stand)' 개념의 탄생! 죠스타의 혈통과 DIO의 100년 숙명을 끊기 위한 50일간의 이집트 대원정",
      powerSystem: {
        name: "스탠드 (Stand / 유파문 幽波紋)",
        desc: "생명 에너지가 형상화되어 본체의 곁에 서서(Stand by me) 초자연적인 능력을 발휘하는 수호령. 타로 카드와 이집트 9영신을 모티브로 함."
      },
      synopsis: {
        intro: "100년 전 대서양 바다 밑으로 가라앉았던 디오가 조나단의 육체를 빼앗아 'DIO'로 부활합니다. 그 여파로 죠스타 혈통에게 '스탠드' 능력이 발현되지만, 온화한 성품의 어머니 홀리는 스탠드를 견디지 못하고 50일의 시한부 판정을 받습니다.",
        development: "어머니를 구하기 위해 고등학생 쿠죠 죠타로, 외할아버지 죠셉 죠스타, 압둘, 카쿄인, 폴나레프, 그리고 개 이기가 뭉친 6명의 '스타더스트 크루세이더즈'는 DIO가 숨어있는 이집트 카이로를 향해 대륙을 횡단합니다. DIO가 보낸 타로 카드와 이집트 신의 이름을 가진 수많은 자객 스탠드사들과 사투를 벌입니다.",
        climax: "카이로에서 벌어진 최종 결전. 카쿄인은 죽어가며 DIO의 스탠드 '더 월드'의 정체가 '시간 정지'임을 죠셉에게 전달합니다. 죠타로는 절체절명의 위기에서 같은 타입의 스탠드인 '스타 플래티나'의 잠재력을 각성시켜 멈춘 시간 속으로 진입하고, 치열한 오라오라 vs 무다무다 러시 끝에 DIO를 산산조각 내며 100년의 저주를 끝냅니다."
      },
      musicInfo: {
        op: "STAND PROUD (1기) / 죠죠 그 피의 기억 ~end of THE WORLD~ (2기)",
        ed: "Walk Like an Egyptian - The Bangles / Last Train Home - Pat Metheny Group"
      },
      trivia: [
        "'스탠드'라는 배틀 만화 역사상 가장 혁명적인 초능력 개념이 확립된 기념비적인 파트입니다.",
        "엔딩곡 Pat Metheny Group의 'Last Train Home'은 크루세이더즈 멤버들의 이집트 여행 사진과 겹쳐지며 수많은 팬들을 눈물짓게 만든 전설의 명곡입니다.",
        "죠타로의 모자와 머리카락이 일체화된 독특한 디자인은 아라키 히로히코 작가의 의도된 스타일 연출입니다."
      ],
      characters: [
        {
          id: "jotaro_part3",
          name: "쿠죠 죠타로",
          origName: "Jotaro Kujo / 空条 承太郎",
          role: "protagonist",
          roleLabel: "주인공 (3대 죠죠)",
          ability: "스타 플래티나 (Star Platinum)",
          abilityType: "근거리 파워형 스탠드",
          abilityDesc: "스탠드계 최강의 파괴력, 광속에 달하는 스피드, 탄환을 맨손으로 잡는 초정밀 동작성. DIO와의 결전에서 '시간 정지(Time Stop)' 능력까지 각성함.",
          stats: { power: "A", speed: "A", range: "C", durability: "A", precision: "A", potential: "A" },
          description: "말수는 적고 거칠어 보이지만 누구보다 따뜻한 마음과 차가운 이성을 지닌 불량 고교생. 죠죠 시리즈 전체를 상징하는 영원한 주인공이자 절대적인 든든함의 상징.",
          quote: "네 녀석의 패인은... 단 하나뿐이다, DIO. 단 하나의 심플한 답이다... '네 녀석은 나를 화나게 했다.'",
          quoteOrigin: "DIO와의 최종 대결에서 승리한 직후",
          musicHomage: "타로 카드의 '별(The Star)'"
        },
        {
          id: "dio_part3",
          name: "DIO",
          origName: "DIO / ディオ",
          role: "antagonist",
          roleLabel: "최종 보스 / 악의 제왕",
          ability: "더 월드 (The World)",
          abilityType: "근거리 파워형 & 시간 지배",
          abilityDesc: "최대 5초(죠셉의 피를 마신 후 9초) 동안 흐르는 세계의 시간을 완전히 정지시킴. 스타 플래티나와 필적하는 괴력과 스피드를 보유.",
          stats: { power: "A", speed: "A", range: "C", durability: "A", precision: "B", potential: "B" },
          description: "조나단의 목 아래 신체를 빼앗아 100년 만에 부활한 밤의 제왕. 강력한 카리스마와 육신의 싹으로 전 세계의 스탠드사들을 복종시켰으며, 시간을 지배하여 완전한 정점에 서고자 했습니다.",
          quote: "더 월드! 시간이여 멈춰라!! 로드롤러다(로드롤러다아아앗)!!",
          quoteOrigin: "카이로 시내에서 죠타로를 짓누르기 위해 중장비를 내리찍으며",
          musicHomage: "타로 카드의 '세계(The World)'"
        },
        {
          id: "kakyoin",
          name: "카쿄인 노리아키",
          origName: "Noriaki Kakyoin / 花京院 典明",
          role: "ally",
          roleLabel: "냉철한 책사",
          ability: "하이로펀트 그린 (Hierophant Green)",
          abilityType: "원격 조작형 스탠드",
          abilityDesc: "신체를 촉수처럼 가늘게 풀어 건물 전체에 결계를 치거나, 에메랄드 형태의 파괴 에너지를 난사하는 '에메랄드 스플래시'를 구사.",
          stats: { power: "C", speed: "B", range: "A", durability: "B", precision: "C", potential: "D" },
          description: "어릴 때부터 스탠드가 보여 고독했던 모범생. DIO의 세뇌에서 풀려난 뒤 생애 처음으로 자신을 이해해 준 동료들을 위해 목숨을 바치며 '시간 정지'의 비밀을 풀어냅니다.",
          quote: "받아라, DIO! 반경 20m 에메랄드 스플래시를!! 이것이... 나의... 마지막... 메시지다...",
          quoteOrigin: "카이로 시계탑에서 물탱크에 날아가 치명상을 입은 순간 시계판을 쏘며",
          musicHomage: "타로 카드의 '교황(The Hierophant)'"
        },
        {
          id: "polnareff",
          name: "장 피에르 폴나레프",
          origName: "Jean Pierre Polnareff / J・P・ポルナレフ",
          role: "ally",
          roleLabel: "긍지 높은 기사",
          ability: "실버 채리엇 (Silver Chariot)",
          abilityType: "초고속 근접 검술형",
          abilityDesc: "은빛 갑옷을 입은 중세 기사 모습의 스탠드. 레이피어를 빛의 속도로 찌르며 갑옷을 벗어던지면 잔상이 생길 정도의 초스피드로 분신 공격 구사.",
          stats: { power: "C", speed: "A", range: "C", durability: "B", precision: "A", potential: "C" },
          description: "여동생의 원수(양손이 오른손인 남자 J. 가일)를 갚기 위해 여행에 합류한 프랑스 출신 검사. 감정 표현이 풍부하고 유쾌하지만 동료를 향한 의리만큼은 누구보다 뜨겁습니다.",
          quote: "지옥에서 네 놈에게 보낼 염불이라도 읊고 있어라!!",
          quoteOrigin: "여동생의 원수 J. 가일을 심판하며",
          musicHomage: "프랑스의 팝 가수 미셸 폴나레프(Michel Polnareff)"
        },
        {
          id: "avdol",
          name: "무함마드 압둘",
          origName: "Muhammad Avdol / モハメド・アヴドゥル",
          role: "ally",
          roleLabel: "이집트 점술사",
          ability: "매지션즈 레드 (Magician's Red)",
          abilityType: "화염 방사 조작형",
          abilityDesc: "맹렬한 화염을 자유자재로 다루며 철골도 순식간에 녹여버리는 크로스 파이어 허리케인과 생명 탐지 열 레이더를 구사.",
          stats: { power: "B", speed: "B", range: "C", durability: "B", precision: "C", potential: "D" },
          description: "죠셉의 오랜 친구이자 카이로의 점술사. 풍부한 지식으로 일행을 이끌며, 위험한 순간마다 동료들을 감싸고 자신을 희생하는 헌신적인 전사.",
          quote: "YES, I AM! (チッチッチッ No, No, No...)",
          quoteOrigin: "무인도에서 극적으로 생존하여 복귀했을 때",
          musicHomage: "타로 카드의 '마술사(The Magician)' + 미국 팝 가수 폴라 압둘(Paula Abdul)"
        },
        {
          id: "iggy",
          name: "이기",
          origName: "Iggy / イギー",
          role: "ally",
          roleLabel: "시크한 보스턴 테리어",
          ability: "더 풀 (The Fool)",
          abilityType: "모래 조작형 스탠드",
          abilityDesc: "형태가 없는 모래를 뭉쳐 날개 달린 괴수로 변형시키거나 글라이더로 활공할 수 있어 어떤 물리적 타격에도 쉽게 파괴되지 않음.",
          stats: { power: "B", speed: "C", range: "D", durability: "C", precision: "D", potential: "C" },
          description: "커피맛 껌을 좋아하는 뉴욕 뒷골목의 떠돌이 개 보스. 인간을 귀찮아했으나 바닐라 아이스전에서 폴나레프를 구하기 위해 자신의 목숨을 바치며 숭고한 긍지를 증명합니다.",
          quote: "멍!(강아지를 좋아하는 어린애를 모른 척할 순 없잖아!)",
          quoteOrigin: "맹인 스탠드사 은두르 및 펫숍과의 혈투 속 속마음",
          musicHomage: "타로 카드의 '바보(The Fool)' + 펑크 록의 대부 이기 팝(Iggy Pop)"
        }
      ]
    },
    {
      id: 4,
      number: "Part 4",
      title: "다이아몬드는 부서지지 않는다",
      englishTitle: "Diamond is Unbreakable",
      japaneseTitle: "ダイヤモンドは砕けない",
      year: "1999년",
      setting: "일본 M현 S시 모리오초 (아늑하고 평화로운 가상의 소도시)",
      animationInfo: "2016년 방영 (총 39화) / david production",
      themeColor: "#ec4899", // Pink / Magenta
      accentColor: "#db2777",
      gradient: "from-pink-600 via-rose-800 to-slate-900",
      cardBorder: "border-pink-500",
      badgeColor: "bg-pink-600 text-white",
      catchphrase: "평화로운 마을 모리오초에 숨어든 연쇄살인마! 황금의 정신으로 우리들의 마을을 지켜라!",
      powerSystem: {
        name: "스탠드를 부여하는 활과 화살 & 트리키한 일상형 능력",
        desc: "스탠드 소질이 있는 사람을 꿰뚫어 강제로 각성시키는 화살. 부수는 것보다 고치고 바꾸는 등 개성 넘치는 생활 밀착형 능력들의 향연."
      },
      synopsis: {
        intro: "1999년, 쿠죠 죠타로는 죠셉의 숨겨진 아들이자 자신의 외삼촌인 고교생 히가시카타 죠스케를 찾아 일본의 평화로운 지방 도시 모리오초에 도착합니다. 모리오초에는 누군가가 '활과 화살'로 스탠드사를 양산하며 불온한 사건들이 일어나고 있었습니다.",
        development: "죠스케는 바보 같지만 의리 넘치는 친구 니지무라 오쿠야스, 작지만 용기 있는 히로세 코이치, 인기 만화가 키시베 로한 등 개성 만점의 동료들과 만나 교류하며 마을의 크고 작은 사건들을 해결해 나갑니다. 하지만 그 이면에는 15년 동안 여성의 손을 수집해 온 엽기 연쇄살인마가 조용히 숨어 살고 있었습니다.",
        climax: "살인마 키라 요시카게는 정체가 탄로 나자 타인의 얼굴을 빼앗아 숨어들고, 궁지에 몰려 시간을 1시간 되돌리는 제3의 폭탄 '바이츠 더 더스트'를 각성합니다. 그러나 죠스케 일행과 모리오초 주민들의 불굴의 연대와 황금의 정신에 포위된 키라는 결국 구급차에 치여 비참한 최후를 맞이합니다."
      },
      musicInfo: {
        op: "Crazy Noisy Bizarre Town / chase / Great Days",
        ed: "I Want You - Savage Garden (90년대 감성의 명곡)"
      },
      trivia: [
        "세계 멸망이나 대륙 횡단이 아닌, '한 마을의 일상과 서스펜스'를 다룬 독특하고 세련된 분위기로 전 세계적인 인기를 얻었습니다.",
        "키시베 로한의 '하지만 거절한다(だが断る)'는 애니메이션 역사상 가장 유명한 거절 대사로 꼽힙니다.",
        "히가시카타 죠스케의 머리 모양을 놀리면 천하의 죠타로라도 주먹을 피할 수 없을 정도로 분노합니다."
      ],
      characters: [
        {
          id: "josuke",
          name: "히가시카타 죠스케",
          origName: "Josuke Higashikata / 東方 仗助",
          role: "protagonist",
          roleLabel: "주인공 (4대 죠죠)",
          ability: "크레이지 다이아몬드 (Crazy Diamond)",
          abilityType: "근거리 파워형 & 물질 복원/수복",
          abilityDesc: "스타 플래티나급의 파워와 스피드로 타격하면서, 부서진 물건이나 다친 사람을 순식간에 원래 상태로 되돌리는 경이로운 치유 능력(단, 사망자나 자신의 상처는 치료 불가).",
          stats: { power: "A", speed: "A", range: "D", durability: "B", precision: "B", potential: "C" },
          description: "죠셉 죠스타의 사생아. 리젠트 머리에 자부심을 가진 모리오초 부도우가오카 고교 1학년. 평소엔 용돈을 밝히는 평범한 소년이지만 위험에 처한 사람을 절대 지나치지 못하는 정의감을 지녔습니다.",
          quote: "그레이트하군... 내 머리 모양에 대해 뭐라고 했냐, 이 자식아?!",
          quoteOrigin: "적들이 자신의 리젠트 헤어를 모욕했을 때 폭주하며",
          musicHomage: "핑크 플로이드의 'Shine On You Crazy Diamond'"
        },
        {
          id: "kira",
          name: "키라 요시카게",
          origName: "Yoshikage Kira / 吉良 吉影",
          role: "antagonist",
          roleLabel: "최종 보스 / 조용한 살인마",
          ability: "킬러 퀸 (Killer Queen)",
          abilityType: "폭탄 생성형 스탠드",
          abilityDesc: "만진 물건을 무엇이든 흔적도 없이 소멸시키는 제1의 폭탄, 무한 추적 자폭 전차 '시어 하트 어택', 시간을 1시간 되돌려 폭살시키는 '바이츠 더 더스트(Bites the Dust)'.",
          stats: { power: "A", speed: "B", range: "D", durability: "A", precision: "B", potential: "A" },
          description: "평범한 회사원으로 위장해 평온하고 조용한 삶을 꿈꾸지만, 아름다운 여성의 손을 탐닉하는 뒤틀린 충동을 억누르지 못하는 지능적인 사이코패스 살인마.",
          quote: "나는 언제나 마음 평온한 삶을 살고 싶을 뿐이다...",
          quoteOrigin: "카와지리 코사쿠로 신분을 세탁한 후 자신의 신조를 되뇌며",
          musicHomage: "영국의 전설적인 록 밴드 퀸(Queen)의 노래들"
        },
        {
          id: "okuyasu",
          name: "니지무라 오쿠야스",
          origName: "Okuyasu Nijimura / 虹村 億泰",
          role: "ally",
          roleLabel: "단짝 친구 & 공간 소거",
          ability: "더 핸드 (The Hand)",
          abilityType: "공간 절삭형 스탠드",
          abilityDesc: "오른손 손바닥으로 휘두른 공간과 물질을 차원 너머로 완전히 지워버리는 무시무시한 능력. 지워진 공간이 닫히며 순간이동 효과를 낼 수도 있음.",
          stats: { power: "B", speed: "B", range: "D", durability: "C", precision: "C", potential: "C" },
          description: "머리는 단순하고 충동적이지만 순수하고 정이 넘치는 죠스케의 최고의 파트너. 위험한 능력을 지녔지만 심성이 착해 함부로 사람을 해치지 않습니다.",
          quote: "나, 머리가 나쁘니까 깊게 생각하는 건 질색이라고!",
          quoteOrigin: "죠스케와의 일상 대화 및 위기 상황에서",
          musicHomage: "캐나다의 록 밴드 더 밴드(The Band)"
        },
        {
          id: "koichi",
          name: "히로세 코이치",
          origName: "Koichi Hirose / 広瀬 康一",
          role: "ally",
          roleLabel: "황금의 정신의 표본",
          ability: "에코즈 (Echoes ACT 1 ~ ACT 3)",
          abilityType: "소리 시각화 및 중력 부가 (진화형)",
          abilityDesc: "ACT 1: 소리를 문자로 붙여 울리게 함, ACT 2: 의성어의 물리적 효과를 발현, ACT 3: 대상을 5m 이내에서 짓눌러 초중량을 가하는 '3 프리즈(Three Freeze)'.",
          stats: { power: "B", speed: "B", range: "C", durability: "B", precision: "C", potential: "A" },
          description: "왜소하고 소심했던 소년이었으나 극한의 위험 속에서 놀라운 용기와 성장성을 보여주며 죠타로에게 전폭적인 신뢰를 얻는 모리오초의 진정한 숨은 영웅.",
          quote: "네 녀석이 키라 요시카게라는 걸 안 것만으로도 내 승리다!",
          quoteOrigin: "시어 하트 어택 전에서 키라에게 짓밟히면서도 꺾이지 않고",
          musicHomage: "핑크 플로이드의 명곡 'Echoes'"
        },
        {
          id: "rohan",
          name: "키시베 로한",
          origName: "Rohan Kishibe / 岸辺 露伴",
          role: "ally",
          roleLabel: "천재 만화가",
          ability: "헤븐즈 도어 (Heaven's Door)",
          abilityType: "기억 열람 및 절대 명령 기입",
          abilityDesc: "상대의 얼굴이나 신체를 책의 페이지로 펼쳐 과거의 기억, 사고, 비밀을 읽고, 글씨를 적어넣어 '죠스케를 공격할 수 없다'와 같은 절대적 행동을 강제함.",
          stats: { power: "D", speed: "B", range: "B", durability: "B", precision: "C", potential: "A" },
          description: "리얼리티를 위해서라면 거미의 맛도 보는 괴짜 천재 만화가. 자존심이 하늘을 찌르고 인간관계를 혐오하지만, 진실을 추구하는 정신만큼은 누구보다 확고합니다.",
          quote: "하지만 거절한다(だが断る)! 이 키시베 로한이 가장 좋아하는 일 중 하나는, 자기가 강하다고 생각하는 놈에게 『NO』라고 말해주는 거다!",
          quoteOrigin: "하이웨이 스타에게 붙잡혀 죠스케를 유인하라는 협박을 받았을 때",
          musicHomage: "밥 딜런의 'Knockin' on Heaven's Door'"
        }
      ]
    },
    {
      id: 5,
      number: "Part 5",
      title: "황금의 바람",
      englishTitle: "Golden Wind (Vento Aureo)",
      japaneseTitle: "黄金の風",
      year: "2001년",
      setting: "이탈리아 전역 (나폴리, 카프리, 폼페이, 베네치아, 로마 콜로세움)",
      animationInfo: "2018~2019년 방영 (총 39화) / david production",
      themeColor: "#f59e0b", // Golden Amber
      accentColor: "#d97706",
      gradient: "from-amber-500 via-orange-800 to-slate-900",
      cardBorder: "border-amber-500",
      badgeColor: "bg-amber-500 text-black font-bold",
      catchphrase: "마약에 찌든 거리를 구원할 갱스터의 황금 같은 꿈과 운명을 거스르는 결의!",
      powerSystem: {
        name: "스탠드의 궁극적 진화 '스탠드 레퀴엠(Requiem)'",
        desc: "스탠드가 화살에 완전히 꿰뚫려 영혼의 차원을 초월한 절대 능력을 손에 넣는 기적의 진화 형태."
      },
      synopsis: {
        intro: "2001년 이탈리아 나폴리, DIO의 혈통이자 조나단의 피를 이어받은 죠르노 죠바나는 거리를 좀먹는 마약 밀매를 뿌리 뽑기 위해 갱스터 조직 '파시오네'의 보스가 되겠다는 꿈(Gang-Star)을 품습니다.",
        development: "죠르노의 각오를 인정한 브루노 부차라티는 그를 자신의 팀(아바키오, 미스타, 나란차, 푸고)에 합류시킵니다. 팀은 보스의 딸 트리시 우나를 암살팀으로부터 호위하라는 극비 지령을 완수하지만, 보스의 진짜 목적은 자신의 정체를 감추기 위해 딸을 직접 살해하는 것이었습니다. 분노한 부차라티와 죠르노 일행은 보스에게 반기를 듭니다.",
        climax: "로마 콜로세움에서 모습을 드러낸 3부의 영웅 폴나레프의 희생으로 '화살의 비밀'이 밝혀집니다. 보스 디아볼로의 시간을 지우는 무적의 '킹 크림슨'에 맞서, 죠르노는 화살을 받아들여 '골드 익스피리언스 레퀴엠'으로 각성합니다. 모든 행동의 결과를 '0(무)'으로 되돌리는 궁극의 힘으로 디아볼로에게 '영원히 죽음에 도달하지 못하는 무한의 죽음'을 선사하고 파시오네의 새로운 보스가 됩니다."
      },
      musicInfo: {
        op: "Fighting Gold (1기) / 배신자의 레퀴엠 (裏切り者のレクイエム) (2기)",
        ed: "Freek'n You - Jodeci / Modern Crusaders - Enigma"
      },
      trivia: [
        "죠르노의 테마곡인 'il vento d'oro'(피아노 솔로 파트가 흐르면 승리가 확정되는 곡)는 전 세계 인터넷 밈으로 엄청난 열풍을 불렀습니다.",
        "미스타의 숫자 '4' 혐오증(테트라포비아)은 작중 내내 온갖 기상천외한 징크스로 표현됩니다.",
        "이탈리아 패션 브랜드 구찌(GUCCI), 발렌시아가 등과 실제 콜라보가 이뤄질 정도로 시리즈 중 가장 스타일리시한 미장센을 자랑합니다."
      ],
      characters: [
        {
          id: "giorno",
          name: "죠르노 죠바나",
          origName: "Giorno Giovanna / ジョルノ・ジョバァーナ",
          role: "protagonist",
          roleLabel: "주인공 (5대 죠죠)",
          ability: "골드 익스피리언스 & 레퀴엠 (GER)",
          abilityType: "생명 창조 -> 인과율 역전 (영원한 0)",
          abilityDesc: "물건에 생명을 불어넣어 동식물로 변환. 레퀴엠 진화 후에는 상대의 공격 의지와 결과 자체를 '0'으로 되돌려 어떤 공격도 무효화하고 영원히 죽음을 반복하게 만듦.",
          stats: { power: "None(무한)", speed: "None(무한)", range: "None", durability: "None", precision: "None", potential: "None" },
          description: "DIO의 아들이지만 조나단의 고결한 유전자를 이어받아 냉철한 지략과 뜨거운 황금의 정의감을 동시에 품은 소년. 불합리한 운명을 베어 넘기고 암흑가의 정점에 오릅니다.",
          quote: "이 죠르노 죠바나에게는 꿈이 있다!(このジョルノ・ジョバァーナには夢がある!)",
          quoteOrigin: "부차라티에게 갱스터가 되어 거리를 바꾸겠다는 신념을 밝히며",
          musicHomage: "미국의 펑크 밴드 프린스(Prince)의 앨범 'The Gold Experience'"
        },
        {
          id: "bucciarati",
          name: "브루노 부차라티",
          origName: "Bruno Bucciarati / ブローノ・ブチャラティ",
          role: "ally",
          roleLabel: "참된 리더",
          ability: "스티키 핑거즈 (Sticky Fingers)",
          abilityType: "공간 지퍼 생성형",
          abilityDesc: "주먹으로 타격한 모든 표면에 지퍼를 부착하여 벽을 통과하거나, 물체를 분리/결합하고 자신 및 상대의 신체를 분해/회피하는 무궁무진한 공간 활용.",
          stats: { power: "A", speed: "A", range: "C", durability: "D", precision: "C", potential: "D" },
          description: "파시오네의 간부이자 팀의 정신적 지주. 부하들을 친동생처럼 아끼며, 신념을 위해서라면 이미 죽은 몸으로도 영혼의 의지만으로 끝까지 싸워내는 성자 같은 인물.",
          quote: "아리베데르치(Arrivederci / 작별이다)!!",
          quoteOrigin: "적들을 향해 아리아리아리 러시를 날린 후 날리는 시그니처 대사",
          musicHomage: "롤링 스톤즈의 앨범 'Sticky Fingers'"
        },
        {
          id: "diavolo",
          name: "디아볼로 / 도피오",
          origName: "Diavolo / ディアボロ",
          role: "antagonist",
          roleLabel: "최종 보스 / 파시오네의 제왕",
          ability: "킹 크림슨 (King Crimson) & 에피타프",
          abilityType: "시간 소거 및 10초 미래 예지",
          abilityDesc: "에피타프로 최대 10초 뒤의 미래를 정확히 보고, 킹 크림슨으로 그 사이의 시간을 지워버림. 지워진 시간 속에서 디아볼로만이 자유롭게 이동해 무방비한 적의 배후를 찌름.",
          stats: { power: "A", speed: "A", range: "E", durability: "A", precision: "Unknown", potential: "A" },
          description: "자신의 과거와 정체를 지우는 데 극도로 집착하는 이중인격자. 온화한 소년 도피오와 잔혹한 보스 디아볼로를 오가며 운명의 정점에 군림하려 했습니다.",
          quote: "과거는 흘러가고 결과만이 남는다! 이 세상에 남는 것은 오직 결과뿐이다!",
          quoteOrigin: "시간을 삭제하며 부차라티와 죠르노를 몰아세울 때",
          musicHomage: "영국의 프로그레시브 록 밴드 킹 크림슨(King Crimson)"
        },
        {
          id: "mista",
          name: "귀도 미스타",
          origName: "Guido Mista / グイード・ミスタ",
          role: "ally",
          roleLabel: "권총잡이",
          ability: "섹스 피스톨즈 (Sex Pistols)",
          abilityType: "탄환 궤적 조작 군체 스탠드",
          abilityDesc: "리볼버 탄환에 올라타 궤적을 자유자재로 바꾸고 튕겨내는 6명의 요정형 스탠드(No.1, 2, 3, 5, 6, 7 - 숫자 4는 불길하다고 존재하지 않음).",
          stats: { power: "E", speed: "C", range: "B", durability: "A", precision: "A", potential: "B" },
          description: "단순 낙천적이지만 전장에서의 배짱과 직감은 최고인 저격수. 온몸에 수십 발의 총알을 맞으면서도 결코 굴복하지 않고 끝까지 살아남아 죠르노의 오른팔이 됩니다.",
          quote: "진정한 각오란! 암흑의 황야에 나아갈 길을 개척하는 일이다!",
          quoteOrigin: "기아초와의 결사전에서 스스로를 미끼로 삼으며",
          musicHomage: "영국의 전설적인 펑크 록 밴드 섹스 피스톨즈(Sex Pistols)"
        },
        {
          id: "narancia",
          name: "나란차 길가",
          origName: "Narancia Ghirga / ナランチャ・ギルガ",
          role: "ally",
          roleLabel: "순수한 열혈 소년",
          ability: "에어로스미스 (Aerosmith)",
          abilityType: "소형 프롭 전투기형 원격 스탠드",
          abilityDesc: "기관총과 소형 폭탄을 난사하는 전투기 스탠드. 이산화탄소 레이더를 통해 숨어있는 적의 호흡과 움직임을 정확히 감지하여 폭격함.",
          stats: { power: "B", speed: "B", range: "B", durability: "C", precision: "E", potential: "C" },
          description: "배신당해 방황하다 부차라티의 따뜻함에 구원받은 소년. 학교 교육을 제대로 받지 못해 구구단도 서툴지만 친구를 위하는 순수한 의리는 누구보다 뜨겁습니다.",
          quote: "볼라레 비아(Volare via / 날아가 버려라)!",
          quoteOrigin: "적 포르마조를 에어로스미스의 난사로 불태우며",
          musicHomage: "미국의 하드록 밴드 에어로스미스(Aerosmith)"
        },
        {
          id: "abbacchio",
          name: "레오네 아바키오",
          origName: "Leone Abbacchio / レオーネ・アバッキオ",
          role: "ally",
          roleLabel: "과거를 비추는 추적자",
          ability: "무디 블루스 (Moody Blues)",
          abilityType: "과거 재생(리플레이)형 스탠드",
          abilityDesc: "특정 장소와 인물의 과거 행적을 비디오테이프처럼 완벽히 되감아 재현하는 능력. 정밀 조사와 잠입 추적에 있어 무적의 성능.",
          stats: { power: "C", speed: "C", range: "A", durability: "A", precision: "C", potential: "C" },
          description: "부패에 절망해 파트너를 잃고 타락했던 전직 경찰. 부차라티에게 구원받은 후 목숨을 바쳐 충성하며, 죽어가는 순간에도 디아볼로의 진짜 얼굴을 조각해 일행에게 남깁니다.",
          quote: "내 마음이 쉴 수 있는 곳은... 오직 부차라티, 너와 함께 있을 때뿐이다.",
          quoteOrigin: "부차라티의 반역 결의에 아무 망설임 없이 따르며",
          musicHomage: "영국의 프로그레시브 록 밴드 무디 블루스(The Moody Blues)"
        }
      ]
    },
    {
      id: 6,
      number: "Part 6",
      title: "스톤 오션",
      englishTitle: "Stone Ocean",
      japaneseTitle: "ストーンオーシャン",
      year: "2011년",
      setting: "미국 플로리다 주 주립 그린돌핀 스트리트 형무소(수족관) 및 케네디 우주센터",
      animationInfo: "2021~2022년 방영 (총 38화 / 넷플릭스 전 세계 동시 공개) / david production",
      themeColor: "#06b6d4", // Cyan / Aqua
      accentColor: "#0891b2",
      gradient: "from-cyan-600 via-teal-900 to-slate-900",
      cardBorder: "border-cyan-500",
      badgeColor: "bg-cyan-600 text-white",
      catchphrase: "억울한 누명과 감옥을 뚫고, DIO의 망령과 우주의 일순에 맞서는 죠스타 가문의 대서사시의 종막!",
      powerSystem: {
        name: "기억과 스탠드를 빼앗는 'DISC' & '천국에 도달하는 방법'",
        desc: "사람의 정신과 영혼(스탠드 능력)을 CD 형태의 DISC로 추출하여 타인에게 삽입하거나 보관하는 시스템. 신월의 때에 발현되는 중력과 시간의 극한."
      },
      synopsis: {
        intro: "2011년 미국, 죠타로의 딸 쿠죠 죠린은 남자친구의 죄를 뒤집어쓰고 악명 높은 그린돌핀 스트리트 중경비 형무소에 수감됩니다. 면회를 온 아버지 죠타로로부터 받은 펜던트 속 스탠드의 파편에 찔려 실을 다루는 스탠드 '스톤 프리'를 각성합니다.",
        development: "형무소의 진짜 배후는 과거 DIO의 절친이었던 주임 사제 엔리코 푸치였습니다. 푸치는 죠타로의 기억과 스타 플래티나 스탠드를 'DISC'로 강탈해 가사 상태로 만듭니다. 죠린은 동료 죄수 에르메스, 지능을 가진 플랑크톤 군체 F.F, 기억상실자 웨더 리포트, 안나수이, 소년 엠포리오와 함께 아버지의 DISC를 되찾기 위해 탈옥을 감행합니다.",
        climax: "케네디 우주센터에서 푸치는 DIO의 노트를 바탕으로 마침내 우주의 시간을 무한대로 가속시키는 궁극의 스탠드 '메이드 인 헤븐'을 발현합니다. 우주는 가속되어 끝에 도달하고 모든 인류가 미래를 알고 체념하는 '일순 후의 세계'로 재창조됩니다. 죠타로와 죠린 일행은 차례로 쓰러지지만, 죠린이 살려낸 최후의 생존자 엠포리오가 웨더 리포트의 DISC(순수 산소)를 이용해 푸치를 격파하고, 운명의 사슬에서 해방된 새로운 세계가 열립니다."
      },
      musicInfo: {
        op: "STONE OCEAN - ichigo from 죠시라쿠 / Heaven's falling down - sana (sajou no hana)",
        ed: "Distant Dreamer - Duffy"
      },
      trivia: [
        "죠죠 시리즈 최초이자 유일한 여성 주인공 파트이며, 1부부터 이어진 '죠스타 가문 vs DIO' 100년 혈전의 본래 세계관 완결편입니다.",
        "엔딩곡 Duffy의 'Distant Dreamer'와 마지막 화의 'What a Wonderful World'는 팬들에게 엄청난 여운과 감동을 안겼습니다.",
        "죠린의 수감 번호는 'FE40536'입니다."
      ],
      characters: [
        {
          id: "jolyne",
          name: "쿠죠 죠린",
          origName: "Jolyne Cujoh / 空条 徐倫",
          role: "protagonist",
          roleLabel: "주인공 (6대 죠죠)",
          ability: "스톤 프리 (Stone Free)",
          abilityType: "신체 실 변환 및 결속형",
          abilityDesc: "자신의 신체를 가느다란 실로 풀어내 소리를 도청하거나, 그물망을 짜고 상처를 봉합함. 실을 뭉쳐 고밀도로 만들면 쇠창살도 부수는 강력한 펀치 러시 구사.",
          stats: { power: "A", speed: "B", range: "C(실 1~24m)", durability: "B", precision: "C", potential: "A" },
          description: "쿠죠 죠타로의 딸. 초반에는 방황하고 반항적인 소녀였으나, 아버지를 구하기 위해 감옥의 생지옥 속에서 불굴의 의지와 강인한 전사로 거듭납니다.",
          quote: "이 돌바다(Stone Ocean)에서 자유로워지는 거야!",
          quoteOrigin: "스톤 프리를 각성하며 탈옥을 다짐할 때",
          musicHomage: "지미 헨드릭스의 곡 'Stone Free' + 돌리 파튼의 'Jolene'"
        },
        {
          id: "pucci",
          name: "엔리코 푸치",
          origName: "Enrico Pucci / エンリコ・プッチ",
          role: "antagonist",
          roleLabel: "최종 보스 / DIO를 계승한 신부",
          ability: "화이트스네이크 -> C-MOON -> 메이드 인 헤븐",
          abilityType: "DISC 추출 -> 중력 역전 -> 우주 시간 가속",
          abilityDesc: "기억과 스탠드를 DISC로 추출하는 화이트스네이크, 중력을 수평으로 뒤틀어 낙하시키는 C-MOON, 전 우주의 시간을 무한대로 가속시켜 새로운 세계를 만드는 메이드 인 헤븐.",
          stats: { power: "B", speed: "무한(가속)", range: "C", durability: "A", precision: "C", potential: "A" },
          description: "DIO의 사상에 심취한 그린돌핀 스트리트 형무소의 사제. '인류가 자신의 정해진 미래를 미리 알아 각오하는 것'이 곧 진정한 행복(천국)이라는 뒤틀린 이상을 품고 우주를 일순시킵니다.",
          quote: "사람은 천국에 가야만 한다! 나의 행동엔 일말의 사심도 없다!",
          quoteOrigin: "우주 가속을 시작하며 죠타로 일행을 상대할 때",
          musicHomage: "이탈리아 패션 브랜드 에밀리오 푸치(Emilio Pucci)"
        },
        {
          id: "ermes",
          name: "에르메스 코스텔로",
          origName: "Ermes Costello / エルメス・コステロ",
          role: "ally",
          roleLabel: "의리의 여전사",
          ability: "키스 (Kiss)",
          abilityType: "물질 복제 및 압착 파괴",
          abilityDesc: "손에서 나오는 특수 씰(스티커)을 물체에 붙이면 똑같은 물건이 둘로 복제되고, 씰을 떼어내는 순간 두 물체가 엄청난 속도로 충돌하며 파괴됨.",
          stats: { power: "A", speed: "A", range: "A", durability: "A", precision: "C", potential: "A" },
          description: "언니의 원수를 갚기 위해 일부러 감옥에 들어온 여장부. 거친 말투 속에 깊은 의리와 정을 간직하고 있으며 죠린의 가장 든든한 맹우가 됩니다.",
          quote: "복수란 자신의 운명과 결말을 짓는 일이다!",
          quoteOrigin: "언니를 살해한 스포츠 맥스와의 결전에서",
          musicHomage: "에르메스(Hermès) + 영국의 펑크 록커 엘비스 코스텔로(Elvis Costello)"
        },
        {
          id: "weather_report",
          name: "웨더 리포트",
          origName: "Weather Report / ウェザー・リポート",
          role: "ally",
          roleLabel: "기억을 잃은 사나이",
          ability: "웨더 리포트 -> 헤비 웨더 (Heavy Weather)",
          abilityType: "기상 및 대기 제어 -> 달팽이 환각",
          abilityDesc: "날씨, 바람, 비, 번개, 산소 농도, 독개구리 비 등 대기 현상을 완벽 통제. 기억을 되찾은 후 발현된 헤비 웨더는 무의식의 오존층 굴절로 사람을 달팽이로 변하게 만듦.",
          stats: { power: "A", speed: "B", range: "C", durability: "A", precision: "E", potential: "A" },
          description: "기억을 빼앗긴 채 수감되어 있던 과묵한 청년. 실은 푸치 신부의 친동생(쌍둥이)이었으며, 비극적인 운명에 휩쓸려 자신의 모든 기억을 푸치에게 빼앗겼던 비운의 강자.",
          quote: "네 녀석이 저지른 가장 큰 죄악은... 자신이 악이라는 사실을 깨닫지 못한다는 점이다!",
          quoteOrigin: "푸치 신부와의 마지막 형제 대결에서",
          musicHomage: "미국의 전설적인 퓨전 재즈 밴드 웨더 리포트(Weather Report)"
        },
        {
          id: "foo_fighters",
          name: "F.F (푸 파이터즈)",
          origName: "Foo Fighters / フー・ファイターズ",
          role: "ally",
          roleLabel: "지성을 얻은 플랑크톤",
          ability: "플랑크톤 군체 육체 & 상처 수복 탄환",
          abilityType: "미생물 군체 자율형",
          abilityDesc: "수억 마리의 플랑크톤이 모여 인간의 육체를 형성. 손가락 끝에서 플랑크톤 탄환을 쏘거나, 상처 부위에 증식해 살점을 메워 완벽히 봉합 치료함(물 공급 필수).",
          stats: { power: "B", speed: "A", range: "C", durability: "A", precision: "C", potential: "B" },
          description: "원래 푸치가 지키게 한 습지의 플랑크톤이었으나 죠린의 따뜻한 영혼에 감화되어 동료가 된 존재. 인간으로서의 지성과 '추억'을 소중히 여기며 친구들을 위해 자신을 희생합니다.",
          quote: "이것이 나의 『영혼』이야... 죠린, 너에게 작별을 고할 수 있어서 기뻐...",
          quoteOrigin: "푸치의 습격에서 아나수이와 죠린을 구하고 증발하며",
          musicHomage: "미국의 하드록 밴드 푸 파이터즈(Foo Fighters)"
        },
        {
          id: "anasui",
          name: "나르시소 안나수이",
          origName: "Narciso Anasui / ナルシソ・アナスイ",
          role: "ally",
          roleLabel: "분해와 침투의 구혼자",
          ability: "다이버 다운 (Diver Down)",
          abilityType: "물질 내부 잠행 및 구조 개조",
          abilityDesc: "어떤 물체나 인체 내부로 스탠드를 스며들게 하여 내부 구조를 뜯어고치거나, 충격을 안에 저장해 두었다가 원하는 타이밍에 방출시킴.",
          stats: { power: "A", speed: "A", range: "E", durability: "C", precision: "B", potential: "B" },
          description: "물건이나 시계를 분해하지 않고는 못 배기는 위험한 집착증의 살인범이었으나, 죠린에게 한눈에 반해 그녀를 지키기 위해 무조건적인 희생을 아끼지 않는 순애보 전사.",
          quote: "죠린을 위해서라면 내 목숨 따위 몇 번이라도 던지겠어!",
          quoteOrigin: "케네디 우주센터 결전에서 죠린을 감싸며",
          musicHomage: "미국의 패션 디자이너 안나 수이(Anna Sui)"
        }
      ]
    },
    {
      id: 7,
      number: "Part 7",
      title: "스틸 볼 런",
      englishTitle: "Steel Ball Run",
      japaneseTitle: "スティール・ボール・ラン",
      year: "1890년",
      setting: "19세기 말 북미 대륙 횡단 (태평양 샌디에이고 ~ 대서양 뉴욕 6,000km)",
      animationInfo: "원작 만화 완결 (울트라 점프 / 총 24권) ※ 팬들이 가장 열망하는 애니화 1순위 프로젝트",
      themeColor: "#0284c7", // Sky Blue / Turquoise
      accentColor: "#0369a1",
      gradient: "from-sky-600 via-blue-900 to-slate-900",
      cardBorder: "border-sky-500",
      badgeColor: "bg-sky-500 text-slate-900 font-bold",
      catchphrase: "우주가 일순한 신세계! 6,000km 북미 대륙을 달리는 레이스와 성인의 유해를 둘러싼 인간 찬가!",
      powerSystem: {
        name: "황금장방형의 '회전(Spin)'과 '성인의 유해'",
        desc: "고대 나폴리 왕국 호위대가 전수한 철구의 회전술. 자연계의 황금비율을 적용한 무한의 회전 에너지와 기적을 부르는 '성인의 유해'가 융합된 궁극의 힘."
      },
      synopsis: {
        intro: "1890년 가을, 북미 대륙 6,000km를 말을 타고 횡단하는 세기의 레이스 '스틸 볼 런(상금 5천만 달러)'이 개최됩니다. 하반신 마비로 절망 속에 살던 천재 기수 죠니 죠스타는 나폴리 출신의 수수께끼 사내 자이로 체펠리가 던진 '회전하는 철구'에 닿는 순간 기적처럼 다리가 잠시 움직이는 충격을 받고, 그 비밀을 쫓아 레이스에 참가합니다.",
        development: "사막과 산맥을 건너는 가혹한 레이스 도중, 두 사람은 레이스의 진정한 배후 목적이 북미 대륙 곳곳에 흩어진 기적의 '성인의 유해'를 모으려는 제23대 미국 대통령 퍼니 발렌타인의 국가적 음모임을 알게 됩니다. 죠니는 회전의 가르침과 유해의 힘으로 스탠드 '터스크'를 ACT 1부터 성장시켜 나갑니다.",
        climax: "발렌타인 대통령은 모든 재앙을 타국으로 튕겨내는 무적의 'D4C - 러브 트레인'을 완성합니다. 자이로는 죠니에게 최후의 'Lesson 5'인 말의 힘을 이용한 '무한의 회전'을 전수하고 장렬히 전사합니다. 죠니는 중력을 뚫고 차원을 넘나드는 '터스크 ACT 4'를 각성시켜 발렌타인을 무한의 회전 속에 묻어버리고, 마침내 마음과 육체의 재생을 이루어 냅니다."
      },
      musicInfo: {
        op: "원작 이미지 테마곡: Holy Diver (Dio) / Lovers of the World",
        ed: "팬덤 헌정 추천 테마: Roundabout / Pizza Mozzarella (자이로의 작곡)"
      },
      trivia: [
        "죠죠 시리즈 전체를 통틀어 만화 비평가와 팬덤 사이에서 압도적인 완성도와 문학성으로 '최고의 걸작(Magnum Opus)'으로 평가받는 파트입니다.",
        "자이로 체펠리의 썰렁한 개그 노래인 '피자 모짜렐라~ 피자 모짜렐라~ 렐라렐라렐라~'는 팬들에게 전설적인 유행곡입니다.",
        "7부는 1~6부와 직접 이어지지 않는 '일순 후의 평행세계'이며, 조나단과 디오의 오마주 인물들이 새롭게 등장합니다."
      ],
      characters: [
        {
          id: "johnny",
          name: "죠니 죠스타",
          origName: "Johnny Joestar / ジョニィ・ジョースター",
          role: "protagonist",
          roleLabel: "주인공 (신세계의 죠죠)",
          ability: "터스크 (Tusk ACT 1 ~ ACT 4)",
          abilityType: "손톱 회전탄 -> 중력 차원 관통 무한 회전",
          abilityDesc: "손톱을 회전시켜 고속 발사하는 ACT 1부터, 탄착 구멍을 이동시키는 ACT 2, 자신을 구멍 속에 넣는 ACT 3, 그리고 황금장방형의 힘으로 시공간과 차원의 벽마저 찢어발기는 ACT 4.",
          stats: { power: "A", speed: "B", range: "A", durability: "A", precision: "B", potential: "A" },
          description: "과거 오만함 탓에 총을 맞고 하반신 마비가 된 비운의 천재 기수. '마이너스에서 0으로 돌아가고 싶다'는 절박한 갈망으로 자이로와 함께 달리며 진정한 내면의 성장을 이뤄냅니다.",
          quote: "고마워... 자이로... 정말로 고마워... 그 말밖엔 떠오르지 않아...",
          quoteOrigin: "대통령과의 최종 결전에서 자이로의 마지막 수업을 가슴에 새기며",
          musicHomage: "플리트우드 맥의 앨범 'Tusk'"
        },
        {
          id: "gyro",
          name: "자이로 체펠리",
          origName: "Gyro Zeppeli / ジャイロ・ツェペリ",
          role: "ally",
          roleLabel: "영혼의 스승이자 동반자",
          ability: "철구의 회전술 & 볼 브레이커 (Ball Breaker)",
          abilityType: "나폴리 궁정 의술/회전술",
          abilityDesc: "강철 구체를 던져 근육과 신경을 조작하거나 물을 빨아들이고 왜곡시키는 회전 기술. 말의 에너지를 담은 궁극의 회전은 차원의 벽을 뚫는 '볼 브레이커'를 발현시킴.",
          stats: { power: "A", speed: "A", range: "D", durability: "B", precision: "C", potential: "A" },
          description: "무고한 소년의 사형을 감면받기 위해 참가한 나폴리 왕국의 사형집행인 가문 후계자. 금니에 'GO! GO! ZEPPELI'를 새긴 유쾌한 사내이자 죠니의 인생을 바꾼 진정한 스승.",
          quote: "Lesson 5다... 믿어라! 죠니! 다음은 회전이다!",
          quoteOrigin: "대통령의 러브 트레인을 부수기 위해 마지막 일격을 던지며",
          musicHomage: "레드 제플린 + 록 밴드 볼 브레이커(AC/DC Ballbreaker)"
        },
        {
          id: "valentine",
          name: "퍼니 발렌타인",
          origName: "Funny Valentine / ファニー・ヴァレンタイン",
          role: "antagonist",
          roleLabel: "최종 보스 / 제23대 미국 대통령",
          ability: "D4C (Dirty Deeds Done Dirt Cheap) & 러브 트레인",
          abilityType: "평행세계 이동 및 무적의 빛 결계",
          abilityDesc: "두 물체 사이에 끼어 무수한 평행세계를 자유롭게 오가며, 자신을 교체하거나 타 차원의 동일 인물을 데려와 접촉 소멸시킴. '러브 트레인'은 모든 불행을 세상 어딘가로 튕겨냄.",
          stats: { power: "A", speed: "A", range: "C", durability: "A", precision: "A", potential: "A" },
          description: "조국 미국의 번영만을 위해 성인의 유해를 독점하려는 냉혹한 애국자 대통령. 일말의 사심 없이 국가의 번영을 위해서만 행동하는 신념의 소유자.",
          quote: "나의 마음과 행동엔 일말의 거리낌도 없다...! 이 모든 것은 전부 『정의』다!",
          quoteOrigin: "죠니와의 마지막 교섭과 결투 속에서",
          musicHomage: "AC/DC의 명곡 'Dirty Deeds Done Dirt Cheap'"
        },
        {
          id: "diego",
          name: "디에고 브란도 (Dio)",
          origName: "Diego Brando / ディエゴ・ブランドー",
          role: "antagonist",
          roleLabel: "야망의 천재 기수",
          ability: "스케어리 몬스터즈 (Scary Monsters) & THE WORLD",
          abilityType: "공룡화 변신 스탠드 / 시간 정지",
          abilityDesc: "자신과 타인을 날렵한 육식 공룡(벨로키랍토르)으로 변형시켜 감각과 속도를 극대화. 다른 차원의 디에고는 5초 동안 시간을 멈추는 'THE WORLD'를 구사.",
          stats: { power: "B", speed: "A", range: "D", durability: "A", precision: "B", potential: "B" },
          description: "어릴 적 어머니의 비참한 죽음 이후 오직 세상의 정점에 오르겠다는 야망으로 승마계의 귀공자가 된 사내. 냉철한 동물적 감각과 집념으로 레이스 우승과 유해를 노립니다.",
          quote: "가장 먼저 식탁의 냅킨을 집어 드는 자가 모든 것을 지배한다!",
          quoteOrigin: "대통령과의 두뇌 싸움과 레이스에서",
          musicHomage: "데이비드 보위의 앨범 'Scary Monsters (and Super Creeps)'"
        }
      ]
    }
  ],

  // 죠죠 명대사 룰렛 데이터
  iconicQuotes: [
    { part: "1부", character: "조나단 죠스타", quote: "내 청춘은 디오와의 청춘! 이제부터 그 결말을 짓겠어!" },
    { part: "1부", character: "디오 브란도", quote: "네 녀석은 지금까지 먹은 빵의 개수를 기억하고 있나?" },
    { part: "1부", character: "체펠리 남작", quote: "용기란 공포를 아는 것! 공포를 나의 것으로 삼는 것이다!" },
    { part: "1부", character: "스피드왜건", quote: "이 스피드왜건은 쿨하게 떠나주지!" },
    { part: "2부", character: "죠셉 죠스타", quote: "네 녀석의 다음 대사는... 바로 그거다!" },
    { part: "2부", character: "시저 체펠리", quote: "내 마지막 파문이다! 받아다오, 죠죠!!" },
    { part: "2부", character: "슈트로하임", quote: "독일의 과학력은 세계 제이이이이일!!" },
    { part: "3부", character: "쿠죠 죠타로", quote: "이레 이레 다제(이거야 원)... 네 녀석의 패인은 단 하나, 나를 화나게 했다." },
    { part: "3부", character: "DIO", quote: "더 월드! 시간이여 멈춰라!! 로드롤러다아아앗!!" },
    { part: "3부", character: "카쿄인 노리아키", quote: "반경 20m 에메랄드 스플래시... 이것이 나의 마지막 메시지다..." },
    { part: "3부", character: "무함마드 압둘", quote: "YES, I AM!!" },
    { part: "4부", character: "히가시카타 죠스케", quote: "그레이트하군... 내 머리 모양에 대해 뭐라고 지껄였냐?!" },
    { part: "4부", character: "키시베 로한", quote: "하지만 거절한다(だが断る)!" },
    { part: "4부", character: "키라 요시카게", quote: "나는 조용하고 평온한 삶을 살고 싶을 뿐이다." },
    { part: "4부", character: "히로세 코이치", quote: "네 녀석이 키라 요시카게라는 걸 안 것만으로도 내 승리다!" },
    { part: "5부", character: "죠르노 죠바나", quote: "이 죠르노 죠바나에게는 꿈이 있다!" },
    { part: "5부", character: "브루노 부차라티", quote: "아리아리아리... 아리베데르치(Arrivederci)!" },
    { part: "5부", character: "귀도 미스타", quote: "진정한 각오란 암흑의 황야에 나아갈 길을 개척하는 일이다!" },
    { part: "5부", character: "디아볼로", quote: "세상에 남는 것은 오직 결과뿐이다!" },
    { part: "6부", character: "쿠죠 죠린", quote: "이 돌바다(Stone Ocean)에서 자유로워지는 거야!" },
    { part: "6부", character: "엔리코 푸치", quote: "나의 행동엔 일말의 사심도 없다. 사람은 천국에 가야만 한다!" },
    { part: "6부", character: "웨더 리포트", quote: "네 녀석이 저지른 가장 큰 죄악은 자신이 악이라는 사실을 모른다는 점이다." },
    { part: "7부", character: "죠니 죠스타", quote: "고마워... 자이로... 정말로 고마워..." },
    { part: "7부", character: "자이로 체펠리", quote: "Lesson 5다... 믿어라, 죠니! 다음은 회전이다!" },
    { part: "7부", character: "퍼니 발렌타인", quote: "나의 마음과 행동엔 일말의 거리낌도 없다! 이 모든 것은 전부 『정의』다!" }
  ],

  // 스탠드 진단 테스트 (성향 분석 미니게임)
  standQuiz: {
    questions: [
      {
        q: "위기 상황에서 당신이 가장 먼저 취하는 행동은?",
        options: [
          { text: "정면돌파! 압도적인 힘과 스피드로 밀어붙인다.", type: "power" },
          { text: "주변 환경과 도구를 활용해 트릭키한 묘수를 짠다.", type: "trick" },
          { text: "아군을 회복시키고 상황을 원래대로 수습한다.", type: "support" },
          { text: "시간과 타이밍을 계산해 단 한 번의 치명적인 일격을 노린다.", type: "special" }
        ]
      },
      {
        q: "인생에서 가장 중요하게 생각하는 가치는?",
        options: [
          { text: "친구와 동료들과의 뜨거운 신뢰와 의리", type: "support" },
          { text: "어떤 고난에도 꺾이지 않는 불굴의 긍지와 용기", type: "power" },
          { text: "누구에게도 방해받지 않는 평온하고 조용한 자유", type: "special" },
          { text: "끝없는 호기심과 지식, 새로운 도전", type: "trick" }
        ]
      },
      {
        q: "마음에 드는 초능력 스타일을 고른다면?",
        options: [
          { text: "시간을 멈추거나 가속시키는 절대적인 시공간 조작", type: "special" },
          { text: "상처를 치료하고 부서진 물건을 복원하는 능력", type: "support" },
          { text: "총알을 튕겨내고 공간을 이동하는 감각적인 테크닉", type: "trick" },
          { text: "철판도 뚫어버리는 초광속의 펀치 러시", type: "power" }
        ]
      }
    ],
    results: {
      power: {
        standName: "스타 플래티나 (Star Platinum)",
        type: "근거리 파워형",
        desc: "당신은 강철 같은 멘탈과 무한한 잠재력을 지닌 타입! 위기 앞에서도 결코 흔들리지 않는 대담함으로 모든 장애물을 정면에서 분쇄합니다.",
        catchphrase: "오라오라오라오라!!",
        user: "쿠죠 죠타로"
      },
      trick: {
        standName: "스티키 핑거즈 (Sticky Fingers)",
        type: "공간 창조 & 트릭스터형",
        desc: "당신은 기발한 응용력과 유연한 사고방식을 가진 두뇌파! 불가능해 보이는 상황도 창의적인 발상으로 지퍼처럼 열어젖힙니다.",
        catchphrase: "아리아리아리... 아리베데르치!",
        user: "브루노 부차라티"
      },
      support: {
        standName: "크레이지 다이아몬드 (Crazy Diamond)",
        type: "치유 & 물질 복원형",
        desc: "당신은 다정하고 정의로운 마음씨를 가진 진정한 수호자! 타인의 상처를 보듬고 공동체를 지키는 황금의 정신을 품고 있습니다.",
        catchphrase: "도라라라라라!! 그레이트하군!",
        user: "히가시카타 죠스케"
      },
      special: {
        standName: "더 월드 & D4C (The World & D4C)",
        type: "시공간 지배 & 차원 초월형",
        desc: "당신은 냉철한 통찰력과 카리스마를 지닌 야심가! 시간을 다스리고 차원을 넘나들며 언제나 상황의 완전한 주도권을 쥡니다.",
        catchphrase: "더 월드! 시간이여 멈춰라!!",
        user: "DIO / 퍼니 발렌타인"
      }
    }
  }
};
