/**
 * PICKLIST 에디터 보강 노트 (검색 노출 상위 6편 전용)
 *
 * scripts/build-pick-pages.mjs 가 이 파일을 읽어, 아래 슬러그의 작품 페이지(한국어·English)에만
 *   - 더 깊이 보는 관전 포인트 (2~3개)
 *   - 함께 보기 좋은 추천작 3선 (내부 링크)
 *   - 궁금한 점 (FAQ + FAQPage JSON-LD)
 * 섹션을 붙입니다. 매일 09:00 build-pick-pages.mjs 를 다시 돌려도 이 내용은 그대로 유지됩니다.
 *
 * 규칙: 여기 적는 사실은 index.html 의 TITLES(줄거리·출연·연출·공개일·플랫폼)에 있는 값과
 * 일치하는 것만 씁니다. 새 사실을 추측해 더하지 마세요. 본문을 고친 날이 생기면
 * 작품 페이지 lastmod 도 그날로 갱신됩니다(빌드 스크립트가 바뀐 페이지만 다시 씀).
 */

export const EDITORIAL_NOTES = {
  /* ── 1. 대탈출 : 도시괴담 (티빙 예능) ── */
  "great-escape-urban-legends": {
    ko: {
      deepTitle: "에디터 노트 · 이 시즌을 보는 세 가지 눈",
      points: [
        {
          h: "‘규칙’으로 만든 공포",
          t: "무서움의 방아쇠가 점프스케어가 아니라 규칙이라는 점이 이 시즌의 성격을 가릅니다. 대답하지 말 것, 따라가지 말 것, 눈을 마주치지 말 것 — 여섯 가지 금기를 하나씩 어기는 순간 공간이 반응하는 구조라, 보는 동안 ‘저걸 하면 안 되는데’ 하고 속으로 소리치게 됩니다.",
        },
        {
          h: "0화부터 보면 장치가 보인다",
          t: "본편 전에 공개된 0화 ‘괴담, 그 시작’이 유튜브에 풀버전으로 올라 있습니다. 규칙과 팀 구도를 먼저 잡고 1·2화를 보면, 여섯 명이 왜 그 한마디를 삼키는지가 다른 결로 다가옵니다.",
        },
        {
          h: "매주 수요일 두 편, 중간 합류도 괜찮다",
          t: "회당 70~86분 두 편이 매주 수요일 티빙에 올라옵니다. 중간에 들어와도 그 주 두 편만 따라가면 이어지고, 15세 이상 관람가라 가볍게 틀어 두기보다 조명 끄고 볼 쪽에 가깝습니다.",
        },
      ],
      alsoTitle: "함께 보기 좋은 추천작 3선",
      also: [
        { slug: "exchange-5", why: "같은 티빙 예능. 1월 27일부터 매주 수요일 공개되는 연애 리얼리티로, 티빙 오리지널 예능 라인을 나란히 봅니다." },
        { slug: "second-signal", why: "티빙에서 독점 스트리밍하는 tvN 월화 범죄 스릴러 8부작(15세 이상). 탈출 뒤의 긴장감을 이어 가고 싶을 때." },
        { slug: "night-tales-club", why: "디즈니+의 호러 옴니버스 6부작(1월 29일). 괴담을 더 어둡게, 단편씩 나눠 보고 싶다면." },
      ],
      faqTitle: "궁금한 점",
      faq: [
        {
          q: "《대탈출 : 도시괴담》은 어디서, 언제 볼 수 있나요?",
          a: "티빙 독점으로, 2026년 12월 2일 1·2화를 시작으로 매주 수요일 두 편씩 공개됩니다. 회당 70~86분이고 15세 이상 관람가입니다.",
        },
        {
          q: "본편 전에 봐야 하는 화가 있나요?",
          a: "0화 ‘괴담, 그 시작’이 본편 전에 공개돼 있고 유튜브에 풀버전이 올라와 있습니다. 규칙과 팀 구도를 먼저 보고 1·2화를 보면 장치가 잘 보입니다.",
        },
        {
          q: "중간부터 봐도 괜찮을까요?",
          a: "괜찮습니다. 매주 수요일 그 주 에피소드 두 편만 따라가면 되도록 구성돼 있어, 연말 저녁에 한 시간씩 나눠 보기에 맞습니다.",
        },
      ],
    },
    en: {
      deepTitle: "Editor’s notes — three ways into this season",
      points: [
        {
          h: "Horror built out of rules",
          t: "The scare trigger here is a rulebook, not a jump scare: don’t answer, don’t follow, don’t meet its eyes. Break one of the six taboos and the room answers — which is why you spend the episode shouting “don’t do that” at the screen.",
        },
        {
          h: "Start with episode zero",
          t: "The prequel episode “the beginning of the legend” is already up, with the full version on YouTube. Watch it first for the rules and the team setup, and episodes one and two play differently — you notice which line each of the six swallows.",
        },
        {
          h: "Two episodes every Wednesday — joining mid-run is fine",
          t: "Two 70–86 minute episodes arrive every Wednesday on TVING. Pick it up mid-run and the week’s pair still stands on its own; at 15+ this is closer to lights-off viewing than background variety.",
        },
      ],
      alsoTitle: "Three to watch alongside it",
      also: [
        { slug: "exchange-5", why: "Same platform: TVING’s dating reality returns Jan 27, one episode every Wednesday, on the same TVING variety slate." },
        { slug: "second-signal", why: "A tvN Monday–Tuesday crime thriller streaming exclusively on TVING (8 episodes, 15+) if you want the tension to keep going." },
        { slug: "night-tales-club", why: "Disney+’s six-part horror anthology lands Jan 29 — the same ghost-story instinct, darker, one short story at a time." },
      ],
      faqTitle: "Questions",
      faq: [
        {
          q: "Where and when can I watch The Great Escape: Urban Legends?",
          a: "It is a TVING exclusive. Episodes 1–2 arrived on Dec 2, 2026, followed by two episodes every Wednesday, 70–86 minutes each, rated 15+.",
        },
        {
          q: "Is there an episode to watch before the main run?",
          a: "Episode zero, “the beginning of the legend”, is up already with the full version on YouTube. Watch it for the rules and the team setup before episodes one and two.",
        },
        {
          q: "Can I start in the middle of the season?",
          a: "Yes. The week’s two episodes stand on their own, so a late start works.",
        },
      ],
    },
  },

  /* ── 2. 대리수능 (티빙 범죄 스릴러) ── */
  "the-substitute": {
    ko: {
      deepTitle: "에디터 노트 · 이 드라마를 보는 세 가지 눈",
      points: [
        {
          h: "단 하루, 시험 당일로 좁힌 무대",
          t: "《피라미드 게임》을 만든 박소연 감독은 학교 전체가 아니라 수능 당일 하루를 무대로 삼았습니다. 강남 자사고 전교 1등이자 저소득층 특별장학생인 강건태가 약점을 쥔 남재엽의 대리 시험을 치르게 되는 그 하루가, 세 친구의 인생을 뒤집는 범죄로 번집니다.",
        },
        {
          h: "어른들이 아이들을 거래로 밀어 넣는다",
          t: "부모 세대의 이해관계가 아이들의 거래에 얽힙니다. 엄지원·박혁권·백지원이 맡은 어른들이 왜 아이를 거래로 내모는지가 후반부의 축이고, 그래서 이 드라마는 청춘물보다 가족 서사에 가깝습니다.",
        },
        {
          h: "지금 몰아도 되는 10부작 완주",
          t: "11월 23일 공개 후 매주 월요일 2회씩 올라왔고, 12월 21일 9·10화로 종영했습니다. 티빙에는 공개된 편이 모두 올라와 있어 회차를 기다리지 않고 10부작을 끝까지 볼 수 있습니다.",
        },
      ],
      alsoTitle: "함께 보기 좋은 추천작 3선",
      also: [
        { slug: "second-signal", why: "같은 티빙의 tvN 범죄 스릴러 8부작(15세 이상). 시험을 둘러싼 거래와 사건 수사가 궁금해지면 이어 보기 좋습니다." },
        { slug: "the-blue-road", why: "넷플릭스 범죄·스릴러(19세 이상). 범죄 서사를 더 어두운 온도로 보고 싶을 때." },
        { slug: "the-spot", why: "디즈니+의 심리 스릴러 8부작(1월 13일 공개 시작). ‘내 기억을 믿어도 되나’를 묻는 또 다른 스릴러." },
      ],
      faqTitle: "궁금한 점",
      faq: [
        {
          q: "《대리수능》은 총 몇 부작인가요?",
          a: "10부작입니다. 2026년 11월 23일 공개돼 매주 월요일 2회씩 올라왔고, 12월 21일 9·10화로 종영했습니다.",
        },
        {
          q: "연출과 각본은 누구인가요?",
          a: "《피라미드 게임》을 만든 박소연 감독이 연출을, 최수가 각본을 맡았습니다.",
        },
        {
          q: "어디서 볼 수 있고 등급은 어떻게 되나요?",
          a: "티빙 독점 스트리밍이고 15세 이상 관람가입니다. 공개된 회차가 모두 올라와 있어 몰아보기가 가능합니다.",
        },
      ],
    },
    en: {
      deepTitle: "Editor’s notes — three ways into this series",
      points: [
        {
          h: "One day: exam day",
          t: "Director Park So-yeon (Pyramid Game) sets the story on a single day — exam day — instead of a whole school year. Kang Geon-tae, top of his class at a Gangnam private school on a low-income scholarship, is forced to sit the test for Nam Jae-yeop, who holds his weakness. That one day becomes a crime that overturns three friends’ lives.",
        },
        {
          h: "The adults push the kids into the deal",
          t: "The parents’ interests are wired into the students’ deal. Why the adults played by Uhm Ji-won, Park Hyuk-kwon and Baek Ji-won push the kids into it becomes the engine of the back half — which makes this a family story more than a teen one.",
        },
        {
          h: "All 10 episodes are out",
          t: "It launched on Nov 23, two episodes every Monday, and closed with episodes 9–10 on Dec 21. Every released episode is already on TVING, so you can finish all ten without waiting.",
        },
      ],
      alsoTitle: "Three to watch alongside it",
      also: [
        { slug: "second-signal", why: "A tvN crime thriller on TVING (8 episodes, 15+) — a good follow-on if the deal behind the exam leaves you wanting the investigation." },
        { slug: "the-blue-road", why: "Netflix crime thriller (19+), for when you want the crime story at a darker temperature." },
        { slug: "the-spot", why: "Disney+’s eight-part psychological thriller starts Jan 13 — another story asking whether you can trust your own memory." },
      ],
      faqTitle: "Questions",
      faq: [
        {
          q: "How many episodes does The Substitute have?",
          a: "Ten. It launched on Nov 23, 2026 with two episodes every Monday and ended with episodes 9–10 on Dec 21.",
        },
        {
          q: "Who directs and writes it?",
          a: "Park So-yeon, who made Pyramid Game, directs; Choi Su wrote the script.",
        },
        {
          q: "Where can I watch it, and what is the rating?",
          a: "It streams exclusively on TVING and is rated 15+. Every released episode is available, so it can be watched in one go.",
        },
      ],
    },
  },

  /* ── 3. 잉크 (넷플릭스 영화) ── */
  ink: {
    ko: {
      deepTitle: "에디터 노트 · 이 영화를 보는 세 가지 눈",
      points: [
        {
          h: "1월 8일은 미국·중남미 먼저",
          t: "미국 극장에는 12월 11일 개봉했고, 넷플릭스에는 2027년 1월 8일 미국·중남미 한정으로 올라옵니다. 한국 넷플릭스 공개 일정은 아직 확인되지 않았습니다. 보고 싶다면 국내 개봉·공개 소식을 따로 챙기는 편이 좋습니다.",
        },
        {
          h: "연극을 쓴 사람이 직접 각색했다",
          t: "원작은 제임스 그레이엄의 동명 연극입니다. 그가 직접 각색을 맡고 대니 보일이 연출했습니다. 제83회 베니스국제영화제 개막작으로 먼저 섰고 토론토에서 상영된 뒤라, 상 시즌의 관심이 계속 따라붙는 영화입니다.",
        },
        {
          h: "신문사 사무실이 액션처럼 느껴지는 이유",
          t: "가이 피어스가 서른여덟 살의 루퍼트 머독을, 잭 오코넬이 서른 살 편집장 래리 램을 맡았습니다. 《슬럼독 밀리어네어》와 《28일 후》의 대니 보일이 연출하고, 《스파이더맨: 어크로스 더 스파이더버스》의 대니얼 펨버턴이 음악을 맡아 사무실 장면이 액션처럼 느껴집니다.",
        },
      ],
      alsoTitle: "함께 보기 좋은 추천작 3선",
      also: [
        { slug: "the-take", why: "같은 넷플릭스 영화. 1월 15일 공개하는 범죄 스릴러로 덴젤 워싱턴과 로버트 패틴슨이 맞섭니다." },
        { slug: "cliff-booth", why: "넷플릭스 오리지널 영화(12월 23일 공개). 실화의 무게를 코미디 드라마로 감싼 쪽을 보고 싶다면." },
        { slug: "kennedy", why: "넷플릭스 시대극 가족 드라마 8부작(3월 25일). 실화와 시대극의 결을 길게 이어 보고 싶을 때." },
      ],
      faqTitle: "궁금한 점",
      faq: [
        {
          q: "《잉크》는 언제 볼 수 있나요?",
          a: "미국 극장에서 2026년 12월 11일 개봉했고, 넷플릭스에는 2027년 1월 8일 미국·중남미 한정으로 공개됩니다. 한국 넷플릭스 일정은 아직 확인되지 않았습니다.",
        },
        {
          q: "원작은 무엇인가요?",
          a: "제임스 그레이엄의 동명 연극입니다. 그가 직접 각색했고 대니 보일이 연출했습니다. 1969년 런던, 《더 선》을 인수한 루퍼트 머독과 편집장 래리 램의 이야기입니다.",
        },
        {
          q: "등급은 어떻게 되나요?",
          a: "미국 등급은 R입니다. 국내 등급과 개봉 일정은 아직 발표되지 않았습니다.",
        },
      ],
    },
    en: {
      deepTitle: "Editor’s notes — three ways into this film",
      points: [
        {
          h: "Jan 8 is the US and Latin America first",
          t: "It opened in US theatres on Dec 11 and reaches Netflix on Jan 8, 2027, in the US and Latin America only. No Korean streaming date has been announced, so if you want this one, the theatrical route is worth watching.",
        },
        {
          h: "The playwright adapted his own play",
          t: "James Graham adapted his own play, and Danny Boyle directed. It opened the 83rd Venice Film Festival and played Toronto after that, which is why awards-season attention keeps following it.",
        },
        {
          h: "Why a newsroom plays like an action scene",
          t: "Guy Pearce plays Rupert Murdoch at 38 and Jack O’Connell plays 30-year-old editor Larry Lamb. With Danny Boyle (Slumdog Millionaire, 28 Days Later) directing and Daniel Pemberton (Spider-Man: Across the Spider-Verse) on the score, the newspaper office feels cut like an action sequence.",
        },
      ],
      alsoTitle: "Three to watch alongside it",
      also: [
        { slug: "the-take", why: "Another Netflix film: a crime thriller landing Jan 15 with Denzel Washington against Robert Pattinson." },
        { slug: "cliff-booth", why: "A Netflix original film (Dec 23) when you want the weight of a true story wrapped in a crime comedy-drama." },
        { slug: "kennedy", why: "Netflix’s eight-part period family drama (Mar 25) if you want the true-story, period-drama tone stretched over a longer run." },
      ],
      faqTitle: "Questions",
      faq: [
        {
          q: "When can I watch INK?",
          a: "It opened in US theatres on Dec 11, 2026 and reaches Netflix on Jan 8, 2027, in the US and Latin America only. No Korean streaming date has been announced.",
        },
        {
          q: "What is it based on?",
          a: "James Graham’s play of the same name, which he adapted himself; Danny Boyle directed. It is the story of Rupert Murdoch buying The Sun in 1969 London and handing the paper to editor Larry Lamb.",
        },
        {
          q: "What is the rating?",
          a: "The US rating is R. No Korean rating or release date has been announced.",
        },
      ],
    },
  },

  /* ── 4. 국민 퀴즈 (넷플릭스) ── */
  quiztopia: {
    ko: {
      deepTitle: "에디터 노트 · 이 작품을 보는 세 가지 눈",
      points: [
        {
          h: "‘영상화 불가’라던 1993년 만화",
          t: "1993년 버블 붕괴 직후 연재된 스기모토 레이이치·가토 신키치의 만화가 원작입니다. ‘영상화 불가’라 불리던 작품을 8부작 실사로 옮겼고, 전편이 한 번에 공개된 8부작입니다.",
        },
        {
          h: "엑스트라 연인원 8,000명의 풍경",
          t: "길거리와 술집의 TV에 사람들이 붙어 사는 풍경이 이 작품의 미술이자 주제입니다. 촬영에 연인원 8,000명의 엑스트라가 들어갔습니다.",
        },
        {
          h: "‘디스토피아 예능’이라는 낯선 톤",
          t: "요시다 테루유키가 연출하고 마기가 공동 각본을 썼습니다. 일본 드라마 특유의 과장된 연기를 국가 최고 기관이 된 퀴즈쇼 형식으로 감싼 톤이 낯설고 신선합니다. 야마다 타카유키, 이시다 리코, 쿠라시나 카나, 세토 코지, 다카시마 마사히로, 코이케 에이코, 이시바시 렌지가 출연합니다.",
        },
      ],
      alsoTitle: "함께 보기 좋은 추천작 3선",
      also: [
        { slug: "3-body-problem-season-2", why: "넷플릭스 SF 스릴러 6부작(1월 14일). 거대한 시스템 앞에 선 인간을 다루는 결이 닿아 있습니다." },
        { slug: "the-twin", why: "넷플릭스 심리 스릴러 6부작(1월 1일 전편 공개). 한순간의 사고 뒤에 거짓말이 쌓이는 이야기." },
        { slug: "the-spot", why: "디즈니+ 심리 스릴러 8부작(1월 13일부터 매주 수요일). 의심을 한 주씩 쌓아 가며 따라가는 스릴러." },
      ],
      faqTitle: "궁금한 점",
      faq: [
        {
          q: "《국민 퀴즈》는 총 몇 부작이고 어떻게 공개되나요?",
          a: "8부작이며, 2026년 12월 17일 전편이 한 번에 공개됐습니다.",
        },
        {
          q: "원작은 무엇인가요?",
          a: "1993년 스기모토 레이이치·가토 신키치의 만화입니다. ‘영상화 불가’라던 원작을 8부작 실사로 옮겼습니다.",
        },
        {
          q: "등급과 출연진은 어떻게 되나요?",
          a: "한국 기준 15세 이상 관람가, 미국 등급은 TV-MA입니다. 야마다 타카유키, 이시다 리코, 쿠라시나 카나, 세토 코지 등이 출연합니다.",
        },
      ],
    },
    en: {
      deepTitle: "Editor’s notes — three ways into this series",
      points: [
        {
          h: "A 1993 manga once called unfilmable",
          t: "It adapts Reiichi Sugimoto and Shinkichi Kato’s manga, serialised in 1993 just after the bubble burst — a title long called unfilmable, now an eight-episode live-action series with all episodes released at once.",
        },
        {
          h: "A crowd of 8,000 extras",
          t: "People glued to TV screens in bars, homes and on the street are both the production design and the subject. 8,000 extras were used across the shoot.",
        },
        {
          h: "The strange tone of a ‘dystopian game show’",
          t: "Teruyuki Yoshida directs and co-writes with Magy. The broad acting of Japanese TV wrapped inside a quiz show that has become the supreme authority of the state feels genuinely new. Takayuki Yamada, Riko Ishida, Kana Kurashina, Koji Seto, Masahiro Takashima, Eiko Koike and Renji Ishibashi star.",
        },
      ],
      alsoTitle: "Three to watch alongside it",
      also: [
        { slug: "3-body-problem-season-2", why: "Netflix’s six-episode sci-fi thriller (Jan 14) shares the theme of people facing a vast system." },
        { slug: "the-twin", why: "A Netflix psychological thriller in six episodes (all at once on Jan 1) — one accident, then lies piling up." },
        { slug: "the-spot", why: "Disney+’s eight-part psychological thriller from Jan 13, building suspicion one week at a time." },
      ],
      faqTitle: "Questions",
      faq: [
        {
          q: "How many episodes does Quiztopia have, and how does it release?",
          a: "Eight episodes, all released at once on Dec 17, 2026.",
        },
        {
          q: "What is it based on?",
          a: "Reiichi Sugimoto and Shinkichi Kato’s manga, serialised in 1993 and long called unfilmable, now adapted as an eight-episode live-action series.",
        },
        {
          q: "What is the rating and who stars?",
          a: "It is rated 15+ in Korea and TV-MA in the US, starring Takayuki Yamada, Riko Ishida, Kana Kurashina, Koji Seto and others.",
        },
      ],
    },
  },

  /* ── 5. 스틸 볼 런 (넷플릭스 애니) ── */
  "steel-ball-run": {
    ko: {
      deepTitle: "에디터 노트 · 이 시즌을 보는 세 가지 눈",
      points: [
        {
          h: "4~6 STAGE, 2027년 6월 25일부터 매주 금요일",
          t: "12화가 2027년 6월 25일부터 매주 금요일 넷플릭스에서 세계 독점 선공개됩니다. 1~3 STAGE는 이미 공개 중이라, 지금 따라잡으면 6월에 4부로 자연스럽게 이어집니다.",
        },
        {
          h: "‘스탠드’가 아니라 ‘회전’",
          t: "7부의 무기는 스탠드가 아니라 회전입니다. 철구가 만드는 회전이라는 물리 규칙이 싸움의 문법이 되고, 캔자스시티를 향한 대평원 구간에서 그 규칙이 처음으로 시험대에 오릅니다.",
        },
        {
          h: "david production·간노 유고, 그리고 새 얼굴들",
          t: "1~3 STAGE에 이어 david production이 제작을 맡고 음악은 간노 유고, 오프닝은 Kroi의 ‘SPIN’, 엔딩은 지바 유키의 ‘죽을까 살까’입니다. 사카타 쇼고(조니 조스타), 아자카미 요헤이(자이로 체펠리)에 이시카와 카이토(디에고 브란도), 다카하시 리에(루시 스틸), 스기타 토모카즈(퍼니 발렌타인)가 목소리를 입힙니다.",
        },
      ],
      alsoTitle: "함께 보기 좋은 추천작 3선",
      also: [
        { slug: "the-one-piece", why: "넷플릭스 애니메이션 7부작(2월 4일). 원작 1화부터 다시 그리는 리메이크로, 모험물의 판을 키워 보고 싶다면." },
        { slug: "blue-eye-samurai-season-2", why: "넷플릭스 애니메이션 6부작(1월 19일). 같은 넷플릭스 애니 라인의 시대극 액션." },
        { slug: "sakamoto-days-2", why: "넷플릭스 애니메이션 시즌 2(1월 18일). 1월부터 넷플릭스 애니를 달려 두고 6월을 기다리는 코스." },
      ],
      faqTitle: "궁금한 점",
      faq: [
        {
          q: "스틸 볼 런 4th–6th STAGE는 언제 공개되나요?",
          a: "2027년 6월 25일부터 매주 금요일 넷플릭스에서 12화가 세계 독점 선공개됩니다.",
        },
        {
          q: "1~3 STAGE를 먼저 봐야 하나요?",
          a: "1~3 STAGE는 이미 공개 중입니다. 지금 따라잡으면 6월에 4부부터 자연스럽게 이어집니다.",
        },
        {
          q: "등급과 제작진은 어떻게 되나요?",
          a: "한국 기준 19세 이상 관람가, 미국 등급은 TV-MA입니다. 원작은 아라키 히로히코의 만화이고 david production이 제작, 간노 유고가 음악을 맡았습니다.",
        },
      ],
    },
    en: {
      deepTitle: "Editor’s notes — three ways into this stage",
      points: [
        {
          h: "Stages 4–6, every Friday from June 25, 2027",
          t: "Twelve episodes arrive on Netflix worldwide from June 25, 2027, one every Friday. Stages 1–3 are already streaming, so catching up now lands you at part four in time.",
        },
        {
          h: "Not the Stand — the spin",
          t: "Part 7’s weapon is not the Stand but the spin: a physical rule the steel balls obey, which becomes the grammar of every fight. The prairie stage toward Kansas City is where that rule is first tested.",
        },
        {
          h: "david production, Yugo Kanno and new voices",
          t: "david production continues from stages 1–3, with Yugo Kanno scoring, Kroi’s “SPIN” as the opening and Chiba Yuuki’s “Shinu ka Ikiru ka” closing. Shogo Sakata (Johnny Joestar) and Yohei Azakami (Gyro Zeppeli) are joined by Kaito Ishikawa (Diego Brando), Rie Takahashi (Lucy Steel) and Tomokazu Sugita (Funny Valentine).",
        },
      ],
      alsoTitle: "Three to watch alongside it",
      also: [
        { slug: "the-one-piece", why: "A seven-episode Netflix anime (Feb 4) remaking the manga from episode one — for a bigger adventure canvas." },
        { slug: "blue-eye-samurai-season-2", why: "A six-episode Netflix anime (Jan 19) in the same Netflix anime lane, period action." },
        { slug: "sakamoto-days-2", why: "Netflix anime, season 2 (Jan 18) — a way to run through Netflix anime from January while waiting for June." },
      ],
      faqTitle: "Questions",
      faq: [
        {
          q: "When do Stages 4–6 of Steel Ball Run release?",
          a: "From June 25, 2027, twelve episodes arrive weekly on Fridays, a Netflix worldwide exclusive first run.",
        },
        {
          q: "Should I watch Stages 1–3 first?",
          a: "Stages 1–3 are already streaming. Catch up now and part four follows naturally in June.",
        },
        {
          q: "What is the rating and who makes it?",
          a: "It is rated 19+ in Korea and TV-MA in the US. Based on Hirohiko Araki’s manga, produced by david production with music by Yugo Kanno.",
        },
      ],
    },
  },

  /* ── 6. 가토 (극장 애니) ── */
  gatto: {
    ko: {
      deepTitle: "에디터 노트 · 이 작품을 보는 세 가지 눈",
      points: [
        {
          h: "픽사가 처음, 2D 수채화를 전면에",
          t: "픽사가 처음으로 2D 수채화 질감을 전면에 내세운 작품입니다. 같은 감독의 《루카》가 지중해의 햇빛을 그렸다면, 이번에는 베네치아의 물과 그림자를 붓으로 옮겼습니다.",
        },
        {
          h: "《루카》 팀과 아카데미 음악상의 조합",
          t: "연출은 엔리코 카사로사, 제작은 《루카》의 안드레아 워런입니다. 음악은 아카데미상을 받은 대리오 마리아넬리가 맡고, 슬로바키아 바이올리니스트 바르보라 보토쇼바가 바이올린 선율을 함께 썼습니다.",
        },
        {
          h: "3월 10일 국내 개봉, 미국은 3월 5일",
          t: "미국 개봉(3월 5일)에는 단편 《Loving Dory》가 본편 앞에 붙습니다. 《니모를 찾아서》의 도리를 엘런 디제너러스가 다시 연기하는 작품입니다. 한국 개봉일은 2027년 3월 10일로 확정됐습니다.",
        },
      ],
      alsoTitle: "함께 보기 좋은 추천작 3선",
      also: [
        { slug: "wildwood", why: "1월 6일 국내 개봉한 라이카 스톱모션 판타지(12세 이상). 같은 ‘손으로 만든 질감’의 극장 애니메이션." },
        { slug: "shrek-5", why: "6월 30일 개봉하는 드림웍스 애니메이션. 2027년 여름 극장 애니메이션의 한쪽 기둥." },
        { slug: "spider-man-beyond-the-spider-verse", why: "6월 18일 IMAX 개봉, 3부작 완결. 《가토》와 함께 2027년 극장 애니메이션의 큰 축입니다." },
      ],
      faqTitle: "궁금한 점",
      faq: [
        {
          q: "《가토》 국내 개봉일은 언제인가요?",
          a: "2027년 3월 10일입니다. 미국 개봉일은 3월 5일로 닷새 빠릅니다.",
        },
        {
          q: "누가 만들었나요?",
          a: "픽사 애니메이션 스튜디오가 제작하고, 《루카》의 엔리코 카사로사가 연출, 안드레아 워런이 제작을 맡았습니다. 음악은 대리오 마리아넬리입니다.",
        },
        {
          q: "미국 개봉에서는 어떤 단편이 함께 상영되나요?",
          a: "《Loving Dory》입니다. 《니모를 찾아서》의 도리를 엘런 디제너러스가 다시 연기합니다.",
        },
      ],
    },
    en: {
      deepTitle: "Editor’s notes — three ways into this film",
      points: [
        {
          h: "Pixar’s first full 2D watercolour look",
          t: "Pixar’s first feature built end to end on a 2D hand-painted watercolour look. Where Casarosa’s Luca caught Mediterranean sunlight, this one puts Venice’s water and shadow on paper.",
        },
        {
          h: "The Luca team and an Oscar-winning composer",
          t: "Directed by Enrico Casarosa and produced by Andrea Warren (Luca). Oscar winner Dario Marianelli wrote the score, with violin lines co-written and performed by Slovak violinist Barbora Botošová.",
        },
        {
          h: "Korean theatres Mar 10; the US Mar 5",
          t: "In the US (Mar 5) the short Loving Dory plays in front of it, with Ellen DeGeneres back as Dory from Finding Nemo. Korea gets Gatto on Mar 10, 2027, confirmed by Walt Disney Company Korea.",
        },
      ],
      alsoTitle: "Three to watch alongside it",
      also: [
        { slug: "wildwood", why: "Laika’s stop-motion fantasy opened in Korean theatres on Jan 6 (12+): the same hand-made texture, in a feature." },
        { slug: "shrek-5", why: "DreamWorks animation landing Jun 30 — one pillar of the summer 2027 theatrical animation slate." },
        { slug: "spider-man-beyond-the-spider-verse", why: "Opens Jun 18 in IMAX, closing the trilogy — the other big pillar of 2027 theatrical animation beside Gatto." },
      ],
      faqTitle: "Questions",
      faq: [
        {
          q: "When does Gatto open in Korea?",
          a: "Mar 10, 2027. The US release is Mar 5, five days earlier.",
        },
        {
          q: "Who made it?",
          a: "Pixar Animation Studios produced it, with Enrico Casarosa (Luca) directing and Andrea Warren producing. The score is by Dario Marianelli.",
        },
        {
          q: "Which short plays with it in the US?",
          a: "Loving Dory, with Ellen DeGeneres returning as Dory from Finding Nemo.",
        },
      ],
    },
  },
};
