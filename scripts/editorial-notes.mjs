/**
 * PICKLIST 에디터 보강 노트 (예고편 좋아요 상위 20편 + 기존 4편)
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
  "sonic-the-hedgehog-4": {
    "ko": {
      "deepTitle": "에디터 노트 · 이 영화를 보는 세 가지 눈",
      "points": [
        {
          "h": "익숙한 얼굴 위에 에이미라는 새 축",
          "t": "이번 편을 기다리는 재미는 새 인물을 소개하는 데서만 오지 않습니다. 제프 파울러 감독과 벤 슈워츠, 짐 캐리, 이드리스 엘바, 키아누 리브스, 콜린 오쇼너시까지 앞선 이야기들을 이끌어 온 중심이 그대로 남아 있고, 그 위에 크리스틴 벨이 맡은 에이미 로즈가 경고를 들고 들어옵니다. 그래서 관객은 낯선 세계를 처음부터 배울 필요 없이, 이미 아는 관계가 시간 여행이라는 변수 앞에서 어떻게 흔들리는지를 바로 따라갈 수 있습니다."
        },
        {
          "h": "빠른 질주보다 ‘역사를 다시 쓴다’는 위협",
          "t": "줄거리의 핵심은 단순히 더 빠른 적을 등장시키는 데 있지 않습니다. 살아 돌아온 로보트닉이 역사 자체를 다시 쓰려 하고, 메탈 소닉이 그 계획의 창조물로 앞에 섭니다. 1993년 게임 ‘소닉 CD’에서 가져온 시간 여행과 메탈 소닉의 축을 알면, 이번 질주가 왜 그린힐스 한곳의 소동으로 끝나지 않고 시공간을 넘나드는 추격이 되는지도 자연스럽게 읽힙니다."
        },
        {
          "h": "3월 극장 일정으로 잡아 두기 좋은 이유",
          "t": "북미 개봉일은 2027년 3월 19일이고 국내에서는 롯데엔터테인먼트 배급으로 같은 달 개봉이 안내돼 있습니다. 시리즈 처음으로 아이맥스 상영이 포함된다는 점까지 더해지면, 이 작품은 집에서 나중에 챙겨 보는 속편보다 큰 화면의 속도와 규모를 먼저 확인하고 싶은 극장용 기대작에 가깝습니다. 12월 공개된 예고편 반응이 컸던 만큼, 개봉 달을 미리 표시해 둘 가치가 있습니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "gatto",
          "why": "2027년 3월 10일 극장 개봉으로 안내된 애니메이션이라, 같은 달 극장 애니메이션 일정을 나란히 비교하며 고르기 좋습니다."
        },
        {
          "slug": "angry-birds-movie-3",
          "why": "극장 애니메이션 코미디 어드벤처를 먼저 챙기고 싶을 때 이어 보기 좋은 작품으로, 가족 단위 관람 후보를 넓혀 줍니다."
        },
        {
          "slug": "shrek-5",
          "why": "2027년 6월 30일 극장 개봉 예정인 애니메이션 판타지 코미디라, 상반기 극장 애니메이션 흐름을 이어서 보기 좋습니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《수퍼 소닉 4》는 언제, 어디서 개봉하나요?",
          "a": "북미에서는 2027년 3월 19일 극장 개봉하고, 국내에서는 롯데엔터테인먼트 배급으로 2027년 3월 개봉이 안내돼 있습니다. 실사·CG 하이브리드 장편입니다."
        },
        {
          "q": "새로 합류하는 인물은 누구인가요?",
          "a": "망치를 든 고슴도치 에이미 로즈가 경고를 전하며 등장하고, 크리스틴 벨이 목소리를 맡습니다. 기존 중심 인물인 소닉, 로보트닉, 너클즈, 섀도우, 테일즈도 함께 돌아옵니다."
        },
        {
          "q": "이번 편의 중심 갈등은 무엇인가요?",
          "a": "살아 있는 로보트닉이 역사를 다시 쓰려 한다는 경고에서 출발합니다. 소닉과 친구들, 섀도우가 시공간을 넘나들며 로보트닉과 메탈 소닉을 막아야 하는 이야기입니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into this film",
      "points": [
        {
          "h": "A familiar team, with Amy as the new axis",
          "t": "The pleasure of waiting for this one is not only about meeting a new character. Director Jeff Fowler returns with Ben Schwartz, Jim Carrey, Idris Elba, Keanu Reeves and Colleen O’Shaughnessey, the centre of the earlier films, and Kristen Bell’s Amy Rose arrives carrying the warning. That lets the audience skip the usual re-introductions and go straight to the more interesting question: how do relationships we already know bend when time itself becomes the variable?"
        },
        {
          "h": "The threat is rewriting history, not just running faster",
          "t": "The story is not built around a simply faster opponent. Robotnik is alive and wants to rewrite history, with Metal Sonic standing in front of that plan as his new creation. Knowing that the time travel and Metal Sonic come from the 1993 game Sonic CD makes the shape of the film clearer: this is not a disturbance contained in Green Hills, but a chase that has to move across time to stop the plan at its source."
        },
        {
          "h": "Why it belongs on the March cinema calendar",
          "t": "North America gets the film on March 19, 2027, and Lotte Entertainment is bringing it to Korea in the same month. Add the series’ first IMAX release and this looks less like a sequel to catch up with at home and more like a theatrical event built around speed and scale. With the December trailer drawing such a large response, it is worth marking the month before the spring schedule fills up around it."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "gatto",
          "why": "An animated feature dated March 10, 2027, which makes it an easy same-month cinema comparison when you are planning March viewing."
        },
        {
          "slug": "angry-birds-movie-3",
          "why": "A theatrical animated comedy adventure to put beside it if you are building a family-friendly cinema list for the season."
        },
        {
          "slug": "shrek-5",
          "why": "An animated fantasy comedy dated June 30, 2027, useful for following the first half of the year’s theatrical animation slate."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When and where does Sonic the Hedgehog 4 open?",
          "a": "It opens in North American theatres on March 19, 2027, with Lotte Entertainment releasing it in Korea in March 2027. It is a live-action and CG feature."
        },
        {
          "q": "Who is the major new arrival?",
          "a": "Amy Rose, the hammer-wielding hedgehog who brings the warning, is voiced by Kristen Bell. Sonic, Robotnik, Knuckles, Shadow and Tails return at the centre of the story."
        },
        {
          "q": "What is the central conflict this time?",
          "a": "Robotnik is alive and plans to rewrite history. Sonic, his friends and Shadow race across time to stop him and his new creation, Metal Sonic."
        }
      ]
    }
  },
  "spider-man-beyond-the-spider-verse": {
    "ko": {
      "deepTitle": "에디터 노트 · 이 영화를 보는 세 가지 눈",
      "points": [
        {
          "h": "끝난 자리에서 바로 이어지는 완결편",
          "t": "이 작품은 새로운 사건을 멀리서 불러오는 속편이 아니라, 〈어크로스 더 스파이더버스〉가 멈춘 바로 그 지점에서 마일스를 다시 붙잡습니다. 자기 우주가 아닌 지구-42에 갇혀 있고, 스파이더 소사이어티의 추격은 끝나지 않았으며, 집으로 돌아갈 길도 아직 보이지 않습니다. 그래서 3부작의 마지막 편이라는 말은 홍보 문구가 아니라 이야기의 구조 그 자체입니다. 앞편의 선택이 어떤 대가로 돌아오는지를 끝까지 확인하는 영화입니다."
        },
        {
          "h": "프라울러와의 만남이 만드는 질문",
          "t": "지구-42에서 마일스가 마주하는 상대는 전혀 낯선 악당이 아니라, 스파이더맨이 되지 않은 또 다른 자기 자신입니다. 이 설정이 흥미로운 이유는 대결의 승패보다 ‘다른 조건에서 자랐다면 나는 누구였을까’라는 질문이 먼저 서기 때문입니다. 아버지의 목숨이 걸린 선택과 이미 정해졌다고 여겨지는 미래를 바꾸려는 시도가 겹치면서, 완결편의 긴장은 액션의 크기만이 아니라 마일스가 어떤 결론을 스스로 고르는지에 모입니다."
        },
        {
          "h": "IMAX와 화면 질감을 함께 보는 영화",
          "t": "장편 애니메이션이면서 IMAX·극장 개봉으로 안내되고, 소니 픽처스 애니메이션의 장면마다 질감을 바꾸는 방식이 이번에도 중심에 있습니다. 밥 퍼시케티와 저스틴 K. 톰슨의 연출, 필 로드·크리스토퍼 밀러·데이비드 캘러햄의 각본, 대니얼 펨버턴의 음악까지 앞선 작품들의 제작진이 이어지는 만큼, 이야기의 마무리를 확인하는 동시에 화면이 어떻게 달라지는지를 비교하며 보는 재미가 분명한 작품입니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "your-friendly-neighborhood-spider-man-season-2",
          "why": "2027년 1월 13일 디즈니+에서 공개되는 10부작 애니메이션 시리즈라, 극장 완결편 전에 또 다른 스파이더맨의 성장 이야기를 챙기기 좋습니다."
        },
        {
          "slug": "gatto",
          "why": "2027년 3월 10일 극장 개봉으로 안내된 애니메이션으로, 같은 해 극장 애니메이션의 서로 다른 화면 질감을 비교해 보기 좋습니다."
        },
        {
          "slug": "shrek-5",
          "why": "2027년 6월 30일 극장 개봉 예정인 애니메이션 판타지 코미디라, 6월 극장 애니메이션 일정을 이어서 계획하기 좋습니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《스파이더맨: 비욘드 더 스파이더버스》는 언제 개봉하나요?",
          "a": "미국 개봉일은 2027년 6월 18일로 안내돼 있습니다. 원래 날짜보다 일주일 앞당겨졌고, IMAX와 극장 상영을 전제로 한 장편 애니메이션입니다."
        },
        {
          "q": "이야기는 어디서부터 시작하나요?",
          "a": "〈어크로스 더 스파이더버스〉 직후에서 시작합니다. 마일스는 지구-42에 갇힌 채 추격을 피해 집으로 돌아갈 길을 찾고, 그곳에서 프라울러가 된 또 다른 자신과 마주합니다."
        },
        {
          "q": "주요 제작진과 출연진은 누구인가요?",
          "a": "밥 퍼시케티와 저스틴 K. 톰슨이 연출하고 필 로드, 크리스토퍼 밀러, 데이비드 캘러햄이 각본을 맡았습니다. 셰임 무어, 헤일리 스타인펠드, 오스카 아이작, 제이렐 제롬 등이 출연합니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into this film",
      "points": [
        {
          "h": "A finale that starts exactly where the last film stopped",
          "t": "This is not a sequel that imports a fresh problem from a distance. It picks Miles up at the precise point where Across the Spider-Verse left him: stranded on Earth-42, still hunted by the Spider Society, and still without a clear way home. Calling it the final chapter of a trilogy is therefore not just a label; it describes the structure. The film exists to test what the choices of the previous chapter cost when there is nowhere left to postpone them."
        },
        {
          "h": "The Prowler turns the fight into a question about Miles himself",
          "t": "On Earth-42, the person Miles faces is not an unfamiliar villain but another version of himself who never became Spider-Man. That makes the encounter interesting before any fight begins, because the first question is who Miles might have been under different conditions. With his father’s life at stake and a future everyone insists is already written, the tension gathers around the conclusion Miles chooses for himself, not only around the size of the set pieces."
        },
        {
          "h": "A film to watch for IMAX scale and changing texture",
          "t": "It is presented as an IMAX and theatrical animated feature, with Sony Pictures Animation again changing the texture of the image from scene to scene. Bob Persichetti and Justin K. Thompson direct, Phil Lord, Christopher Miller and David Callaham write, and Daniel Pemberton provides the score. Because the creative team carries over, part of the pleasure is comparative: watching the story close while noticing how the film’s surfaces keep shifting around it."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "your-friendly-neighborhood-spider-man-season-2",
          "why": "A ten-episode animated series arriving on Disney+ on January 13, 2027, offering another Spider-Man coming-of-age story before the theatrical finale."
        },
        {
          "slug": "gatto",
          "why": "An animated feature dated March 10, 2027, making it a useful same-year comparison for very different approaches to animated texture."
        },
        {
          "slug": "shrek-5",
          "why": "An animated fantasy comedy dated June 30, 2027, which helps turn June into a planned run of theatrical animation."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When does Spider-Man: Beyond the Spider-Verse open?",
          "a": "The US date is June 18, 2027, moved up by a week. It is an animated feature planned for IMAX and theatrical release."
        },
        {
          "q": "Where does the story begin?",
          "a": "Immediately after Across the Spider-Verse. Miles is stranded on Earth-42, avoiding the Spider Society while looking for a way home, and meets the Prowler version of himself."
        },
        {
          "q": "Who made it and who stars?",
          "a": "Bob Persichetti and Justin K. Thompson direct from a script by Phil Lord, Christopher Miller and David Callaham. Shameik Moore, Hailee Steinfeld, Oscar Isaac and Jharrel Jerome are among the cast."
        }
      ]
    }
  },
  "ray-gunn": {
    "ko": {
      "deepTitle": "에디터 노트 · 이 영화를 보는 세 가지 눈",
      "points": [
        {
          "h": "미래 도시에 남은 낡은 탐정의 방식",
          "t": "배경은 1939년을 바라보는 대체 미래의 거대 도시 메트로피아지만, 사설탐정 레이먼드 건의 일하는 방식은 의도적으로 낡아 있습니다. 외계인 조수 아이-라와 함께 사건을 쫓는 구도 덕분에, 이 영화의 SF는 장치 자랑보다 탐정이 도시의 뒷면을 어떻게 읽어 내는지에 더 가깝습니다. 화려한 도시와 그 지하가 대비될수록, 레이 건이라는 인물이 왜 옛 방식을 놓지 않는지도 이야기의 중요한 질문이 됩니다."
        },
        {
          "h": "누아르의 그림자를 애니메이션으로 옮긴 실험",
          "t": "브래드 버드가 오래 품어 온 프로젝트라는 점은 화면의 방향을 설명해 줍니다. 이 작품에서 먼저 봐야 할 것은 속도감 있는 움직임만이 아니라, 1940년대 필름 누아르의 그림자와 각도가 애니메이션 안에서 어떻게 살아나는지입니다. 샘 록웰, 스칼렛 요한슨, 톰 웨이츠, 보비 캐너베일, 앨런 튜딕, 맷 베리까지 개성이 강한 목소리들이 모인 만큼, 인물들의 말투와 침묵이 장면의 분위기를 어떻게 바꾸는지도 함께 들을 만합니다."
        },
        {
          "h": "노래와 스코어가 만드는 또 다른 결",
          "t": "최고의 스타 비너스 노바가 사건에 얽히는 설정은 음악과 분리해서 보기 어렵습니다. 김브라가 비너스 노바의 노래를 쓰고 마이클 자키노가 스코어를 맡았다는 조합은, 이 영화가 탐정물인 동시에 무대 위의 화려함과 도시의 어둠을 오가는 작품이라는 신호입니다. 국내 일부 극장 상영을 거쳐 12월 18일 넷플릭스에 공개되는 일정이므로, 집에서 볼 때도 화면비와 질감을 의식하며 보면 극장용으로 설계된 결이 더 잘 드러납니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "cliff-booth",
          "why": "2026년 12월 23일 넷플릭스 공개로 안내된 범죄 코미디 드라마라, 같은 달 넷플릭스 영화의 서로 다른 분위기를 비교하기 좋습니다."
        },
        {
          "slug": "the-take",
          "why": "2027년 1월 15일 넷플릭스 공개 예정인 범죄 스릴러로, 탐정물의 긴장감을 은행 강도 계획의 퍼즐로 바꿔 이어 보기 좋습니다."
        },
        {
          "slug": "blue-eye-samurai-season-2",
          "why": "2027년 1월 19일 넷플릭스 공개로 안내된 애니메이션이라, 성인 취향 애니메이션의 화면 질감을 나란히 비교하기 좋습니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《레이 건》은 언제, 어디서 볼 수 있나요?",
          "a": "국내에서는 12월 2일 일부 극장에서 먼저 개봉했고, 2026년 12월 18일 넷플릭스에 공개됩니다. 러닝타임은 1시간 59분입니다."
        },
        {
          "q": "등급과 장르는 어떻게 되나요?",
          "a": "애니메이션 SF 누아르이며 국내 등급은 12+, 미국 등급은 PG입니다. 거대 도시 메트로피아를 배경으로 사설탐정 레이먼드 건의 사건을 따라갑니다."
        },
        {
          "q": "누가 만들고 누가 출연하나요?",
          "a": "브래드 버드가 연출과 각본을 맡고 매슈 로빈스가 각본에 함께했습니다. 샘 록웰, 스칼렛 요한슨, 톰 웨이츠, 보비 캐너베일, 앨런 튜딕, 맷 베리가 출연합니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into this film",
      "points": [
        {
          "h": "An old-fashioned detective inside a future city",
          "t": "The setting is Metropia, a vast city in an alternate future imagined from 1939, but private eye Raymond Gunn still works in deliberately old ways. His partnership with the alien Eye-Ra keeps the science fiction from becoming a display of gadgets; the real interest is how a detective reads the underside of a glittering city. The brighter Metropia looks, the more Gunn’s refusal to abandon his methods becomes part of the story’s question."
        },
        {
          "h": "Film-noir shadow translated into animation",
          "t": "That Brad Bird carried this project for decades helps explain the film’s visual priorities. The thing to watch is not only movement, but how the shadows and angles of 1940s film noir survive inside animation. Sam Rockwell, Scarlett Johansson, Tom Waits, Bobby Cannavale, Alan Tudyk and Matt Berry bring strongly distinct voices, so the way a line is delivered — or withheld — becomes part of how each scene changes temperature."
        },
        {
          "h": "Songs and score give the mystery another texture",
          "t": "Megastar Venus Nova is not separate from the film’s music. Kimbra wrote her songs and Michael Giacchino composed the score, a pairing that signals a detective story moving between stage glamour and the city’s darker rooms. After select theatrical play in Korea, it reaches Netflix on December 18. Even at home, it rewards attention to aspect ratio and texture, because those choices carry the theatrical design into the streaming version."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "cliff-booth",
          "why": "A crime comedy-drama dated December 23, 2026 on Netflix, making it a same-month comparison with a very different tone."
        },
        {
          "slug": "the-take",
          "why": "A Netflix crime thriller dated January 15, 2027, shifting the tension from a detective’s case to the puzzle of a bank-robbery plan."
        },
        {
          "slug": "blue-eye-samurai-season-2",
          "why": "A Netflix animated series dated January 19, 2027, useful for comparing adult-leaning animation textures side by side."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When and where can I watch Ray Gunn?",
          "a": "It played select Korean theatres from December 2 and reaches Netflix on December 18, 2026. The running time is 1 hour 59 minutes."
        },
        {
          "q": "What genre and rating is it?",
          "a": "It is an animated sci-fi noir, rated 12+ in Korea and PG in the US. The story follows private eye Raymond Gunn through the vast city of Metropia."
        },
        {
          "q": "Who made it and who is in the cast?",
          "a": "Brad Bird directs and writes with Matthew Robbins. The cast includes Sam Rockwell, Scarlett Johansson, Tom Waits, Bobby Cannavale, Alan Tudyk and Matt Berry."
        }
      ]
    }
  },
  "the-take": {
    "ko": {
      "deepTitle": "에디터 노트 · 이 영화를 보는 세 가지 눈",
      "points": [
        {
          "h": "완벽한 계획에 남은 단 하나의 변수",
          "t": "이 영화의 출발점은 맨해튼에서 가장 부유한 은행을 턴다는 큰 계획이지만, 긴장은 계획의 규모보다 그 안에 끼어든 개인적인 변수에서 생깁니다. 제대 후 민간 생활에 적응하지 못하던 노아에게 전설적인 도둑 크리스천 카터가 작전을 제안하고, 그 은행 창구에는 노아의 여자친구 로즈가 일하고 있습니다. 그래서 관객은 작전이 성공할지만 묻는 대신, 노아가 누구를 위해 어느 선까지 넘을지를 계속 가늠하게 됩니다."
        },
        {
          "h": "시간 순서를 섞어 절반만 보여 주는 방식",
          "t": "페르난두 메이렐리스 연출과 사이먼 킨버그 각본의 조합에서 눈여겨볼 부분은 정보를 내주는 순서입니다. 시간 순서를 섞은 퍼즐 구조는 관객이 계획의 절반만 알고 따라가게 만들고, 뒤늦게 드러나는 조각이 앞 장면의 의미를 바꿉니다. 이런 방식은 반전을 위한 장치로만 쓰이면 쉽게 지치지만, 노아의 시점에 이야기가 묶여 있을 때는 ‘내가 본 것이 전부인가’라는 의심이 계속 유지됩니다."
        },
        {
          "h": "대화 장면이 중심에 서는 105분",
          "t": "러닝타임은 1시간 45분으로 길지 않고, 2027년 1월 15일 일부 극장과 넷플릭스에 동시에 걸립니다. 덴젤 워싱턴과 로버트 패틴슨을 비롯해 데이지 에드거존스, 대나이 구리라, 숀 해리스, 모이세스 아리아스가 출연하지만, 이 영화의 무게는 대규모 액션보다 인물들이 서로를 떠보는 대화에 실립니다. 누가 무엇을 아는지 보이지 않는 상태가 이어질수록, 짧은 러닝타임 안에서도 신뢰를 둘러싼 긴장이 촘촘하게 쌓입니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "cliff-booth",
          "why": "2026년 12월 23일 넷플릭스 공개로 안내된 범죄 코미디 드라마라, 범죄 서사를 더 가벼운 온도로 바꿔 보고 싶을 때 좋습니다."
        },
        {
          "slug": "ray-gunn",
          "why": "2026년 12월 18일 넷플릭스에 공개되는 애니메이션 SF 누아르로, 범죄와 탐정의 분위기를 전혀 다른 화면으로 이어 보기 좋습니다."
        },
        {
          "slug": "blue-eye-samurai-season-2",
          "why": "2027년 1월 19일 넷플릭스 공개로 안내된 애니메이션이라, 같은 달 넷플릭스에서 긴장감 있는 작품을 이어 고르기 좋습니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《더 테이크》는 언제, 어디서 볼 수 있나요?",
          "a": "2027년 1월 15일 일부 극장과 넷플릭스에 동시에 공개됩니다. 범죄 스릴러 장편이며 러닝타임은 1시간 45분이라, 극장과 스트리밍 중 원하는 방식으로 같은 날부터 볼 수 있습니다."
        },
        {
          "q": "등급은 어떻게 되나요?",
          "a": "미국 등급은 R로 안내돼 있습니다. 국내 등급은 아직 표시되지 않았으므로, 국내 공개 정보를 확인할 때 등급도 함께 살펴보는 편이 좋습니다."
        },
        {
          "q": "누가 만들고 누가 출연하나요?",
          "a": "페르난두 메이렐리스가 연출하고 사이먼 킨버그가 각본을 맡았습니다. 덴젤 워싱턴, 로버트 패틴슨, 데이지 에드거존스, 대나이 구리라, 숀 해리스, 모이세스 아리아스가 출연합니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into this film",
      "points": [
        {
          "h": "One personal variable inside a meticulous plan",
          "t": "The premise begins with a large target — the richest bank in Manhattan — but the tension comes from the personal variable inside the plan. Noah, struggling to settle after leaving the Army, is recruited by master thief Christian Carter, while Noah’s girlfriend Rose works at that bank as a teller. The audience is therefore not only asking whether the robbery works, but how far Noah will go, and for whom, once the plan touches someone he loves."
        },
        {
          "h": "A shuffled timeline that shows only half the plan",
          "t": "With Fernando Meirelles directing Simon Kinberg’s script, the key craft question is the order in which information is released. The shuffled timeline keeps the audience aware of only half the plan, so later pieces can change the meaning of earlier scenes. That device can feel mechanical when it exists only for a twist, but here the story stays close to Noah’s point of view, sustaining a more useful doubt: is what he has seen actually the whole picture?"
        },
        {
          "h": "105 minutes built around conversations",
          "t": "At 1 hour 45 minutes, the film is lean, and it opens in select theatres and on Netflix on January 15, 2027. Denzel Washington and Robert Pattinson lead a cast with Daisy Edgar-Jones, Danai Gurira, Sean Harris and Moisés Arias, yet the weight sits less on large-scale action than on conversations in which people test one another. Because we cannot see what everyone else knows, trust becomes the pressure that keeps tightening inside the short running time."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "cliff-booth",
          "why": "A Netflix crime comedy-drama dated December 23, 2026, for the same broad territory at a lighter temperature."
        },
        {
          "slug": "ray-gunn",
          "why": "An animated sci-fi noir reaching Netflix on December 18, 2026, carrying crime and detection into a completely different visual world."
        },
        {
          "slug": "blue-eye-samurai-season-2",
          "why": "A Netflix animated series dated January 19, 2027, making it an easy same-month follow-up when you want the tension to continue."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When and where can I watch The Take?",
          "a": "It opens in select theatres and on Netflix on January 15, 2027. It is a crime-thriller feature running 1 hour 45 minutes."
        },
        {
          "q": "What is the rating?",
          "a": "The US rating is R. A Korean rating is not listed yet, so it is worth checking the local release information again closer to January 15."
        },
        {
          "q": "Who made it and who stars?",
          "a": "Fernando Meirelles directs from Simon Kinberg’s script. The cast includes Denzel Washington, Robert Pattinson, Daisy Edgar-Jones, Danai Gurira, Sean Harris and Moisés Arias."
        }
      ]
    }
  },
  "narnia-magicians-nephew": {
    "ko": {
      "deepTitle": "에디터 노트 · 이 영화를 보는 세 가지 눈",
      "points": [
        {
          "h": "옷장보다 먼저, 세계가 태어나는 이야기",
          "t": "이 작품을 고르는 가장 큰 이유는 나니아의 시작점으로 돌아간다는 데 있습니다. 디고리와 폴리가 다락벽을 지나 앤드루 커털리의 서재에서 반지를 발견하고, 세계들 사이의 숲을 거쳐 아직 이름 없는 세계와 닿는 과정은 익숙한 판타지의 후일담이 아니라 기원 그 자체입니다. 옷장이나 겨울의 이미지를 먼저 떠올리는 관객에게도, 이 영화는 그 모든 것이 가능해지기 전의 순간을 보여 주겠다는 약속으로 다가옵니다."
        },
        {
          "h": "아이들의 실수가 런던으로 번지는 구조",
          "t": "디고리의 호기심은 작은 모험으로 끝나지 않습니다. 죽어가는 세계의 마지막 여왕 자디스를 런던 한복판으로 불러들이면서, 아이들은 자신이 만든 문제를 되돌리기 위해 다시 어둠 속으로 향해야 합니다. 에마 매키가 자디스, 대니얼 크레이그가 앤드루 커털리, 메릴 스트립이 아슬란의 목소리를 맡은 배치는 이 구조를 더 선명하게 만듭니다. 어른들의 욕망과 아이들의 책임이 맞물리는 지점에서 이야기의 무게가 생깁니다."
        },
        {
          "h": "극장 먼저, 넷플릭스는 그다음이라는 일정",
          "t": "한국에서는 2027년 2월 12일 극장에서 먼저 보고 넷플릭스 공개는 4월 2일입니다. IMAX·극장 개봉으로 안내되고 45일 이상의 극장 상영 기간을 두는 방식이라, 이 작품은 스트리밍 공개일만 기다리기보다 큰 화면에서 아슬란의 노래가 빛과 풀과 강을 만드는 장면을 먼저 확인할 가치가 있습니다. 그레타 거윅이 각본과 연출을 맡았다는 점도, 원작을 어떻게 다시 읽을지 궁금하게 만드는 요소입니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "sonic-the-hedgehog-4",
          "why": "2027년 3월 극장 개봉으로 안내된 실사·CG 액션 모험이라, 판타지 극장 관람 뒤 가족 모험 영화로 이어 보기 좋습니다."
        },
        {
          "slug": "gatto",
          "why": "2027년 3월 10일 극장 개봉으로 안내된 애니메이션으로, 같은 시기 극장에서 보는 판타지와 애니메이션의 질감을 비교하기 좋습니다."
        },
        {
          "slug": "spider-man-beyond-the-spider-verse",
          "why": "2027년 6월 18일 IMAX·극장 개봉으로 안내된 애니메이션이라, 큰 화면으로 보는 세계 구축의 재미를 이어 가기 좋습니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《나니아: 마법사의 조카》는 언제 볼 수 있나요?",
          "a": "한국에서는 2027년 2월 12일 극장에서 먼저 개봉하고, 넷플릭스 공개는 2027년 4월 2일입니다. IMAX와 극장 상영이 함께 안내돼 있습니다."
        },
        {
          "q": "등급과 원작은 어떻게 되나요?",
          "a": "미국 등급은 PG이며 국내 등급은 아직 표시되지 않았습니다. C. S. 루이스의 원작을 바탕으로 그레타 거윅이 각본과 연출을 맡았습니다."
        },
        {
          "q": "주요 출연진은 누구인가요?",
          "a": "데이비드 매케나가 디고리, 베아트리스 캠벨이 폴리, 에마 매키가 자디스, 대니얼 크레이그가 앤드루 커털리를 맡고 메릴 스트립이 아슬란의 목소리를 맡습니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into this film",
      "points": [
        {
          "h": "Before the wardrobe: a world being born",
          "t": "The strongest reason to choose this film is that it returns to the beginning of Narnia rather than adding another later adventure. Digory and Polly pass through the attic wall into Uncle Andrew’s study, find the rings, and reach a wood between the worlds where a pool leads somewhere that does not exist yet. For viewers who first think of the wardrobe or the winter, the promise is precise: this is the moment before those familiar images become possible."
        },
        {
          "h": "A child’s mistake spills into London",
          "t": "Digory’s curiosity does not remain a small adventure. By waking Jadis, the last queen of a dying world, and bringing her into London, the children create a problem they must undo by walking back into the dark. Emma Mackey as Jadis, Daniel Craig as Uncle Andrew and Meryl Streep as the voice of Aslan sharpen that structure, because the story’s weight comes from adult desire and children’s responsibility meeting in the same chain of events."
        },
        {
          "h": "Theatres first, Netflix later",
          "t": "In Korea it opens in theatres on February 12, 2027, before reaching Netflix on April 2, with IMAX and a theatrical window of at least 45 days. That makes it worth seeing Aslan’s song create light, grass and rivers on a large screen rather than simply waiting for the streaming date. Greta Gerwig writing and directing is the other draw: the question is not only what happens, but how she chooses to reread C. S. Lewis."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "sonic-the-hedgehog-4",
          "why": "A live-action and CG action adventure dated for Korean theatres in March 2027, a natural family-adventure follow-up after the fantasy."
        },
        {
          "slug": "gatto",
          "why": "An animated feature dated March 10, 2027, useful for comparing theatrical fantasy and animation textures in the same season."
        },
        {
          "slug": "spider-man-beyond-the-spider-verse",
          "why": "An IMAX theatrical animated feature dated June 18, 2027, continuing the pleasure of world-building designed for a large screen."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When can I watch Narnia: The Magician’s Nephew?",
          "a": "It opens in Korean theatres on February 12, 2027 and reaches Netflix on April 2, 2027. IMAX and theatrical screenings are part of the release plan."
        },
        {
          "q": "What is the rating and source?",
          "a": "The US rating is PG; a Korean rating is not listed yet. Greta Gerwig wrote and directed the film from C. S. Lewis’s book."
        },
        {
          "q": "Who are the main cast members?",
          "a": "David McKenna plays Digory, Beatrice Campbell plays Polly, Emma Mackey plays Jadis, Daniel Craig plays Uncle Andrew, and Meryl Streep voices Aslan."
        }
      ]
    }
  },
  "your-friendly-neighborhood-spider-man-season-2": {
    "ko": {
      "deepTitle": "에디터 노트 · 이 시즌을 보는 세 가지 눈",
      "points": [
        {
          "h": "2학년이 된 피터, 더 어두워지는 변수",
          "t": "시즌 2의 출발점은 피터가 한 학년 올라갔다는 단순한 시간 경과만이 아닙니다. 외계 심비오트를 비롯한 악의 무리가 세력을 키우고, 시즌 1에서 복선으로 깔렸던 존재가 피터에게 말을 걸기 시작합니다. 그래서 이번 시즌은 새로운 악당을 소개하는 데서 그치지 않고, 피터가 자기 안의 어두운 가능성을 어떻게 마주하는지를 묻는 방향으로 무게가 이동합니다. 성장 이야기의 밝음과 심비오트의 위협이 같은 화면에 놓이는 점이 핵심입니다."
        },
        {
          "h": "혼자가 아니라는 말의 무게",
          "t": "줄거리가 로니, 해리, 니코, 그웬의 변화를 함께 강조하는 이유는 분명합니다. 피터의 싸움이 개인의 영웅담으로만 남지 않고, 각자 다른 운명을 개척하는 친구들과의 우정이 시험대에 오르기 때문입니다. 그웬 스테이시가 고스트 스파이더로 활동하고 찰리 콕스의 데어데블이 등장한다는 점까지 더해지면, 이번 시즌은 피터를 둘러싼 관계망이 넓어지는 동시에 그 관계가 흔들리는 과정을 함께 보여 줄 것으로 기대됩니다."
        },
        {
          "h": "클래식 빌런과 제작진의 연속성",
          "t": "닥터 옥토퍼스, 리자드, 라이노, 일렉트로가 한꺼번에 들어오는 구성은 팬서비스로만 읽히지 않습니다. 시즌 1이 오토 옥타비우스가 아직 악당으로 굳지 않은 시점에서 끝났기 때문에, 피터의 편이던 어른이 언제 적으로 돌아서는지가 시즌 전체의 질문이 됩니다. 스튜 리빙스턴과 리자 싱어의 연출, 제프 트래멀의 헤드라이터 체제가 이어지고 1960년대 만화의 질감을 옮긴 화풍도 유지되는 만큼, 변화와 연속성을 함께 확인하기 좋은 시즌입니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "spider-man-beyond-the-spider-verse",
          "why": "2027년 6월 18일 IMAX·극장 개봉으로 안내된 3부작 완결편이라, 시리즈 애니메이션 뒤 극장 스파이더맨으로 이어 보기 좋습니다."
        },
        {
          "slug": "the-one-piece",
          "why": "2027년 2월 4일 넷플릭스 공개로 안내된 7부작 애니메이션이라, 성장과 모험의 결을 다른 작품으로 넓혀 보기 좋습니다."
        },
        {
          "slug": "sakamoto-days-2",
          "why": "2027년 1월 18일 넷플릭스 공개로 안내된 애니메이션 시즌 2라, 같은 달 애니메이션 시리즈를 이어서 챙기기 좋습니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "시즌 2는 언제, 어디서 공개되나요?",
          "a": "2027년 1월 13일 디즈니+에서 공개되며 총 10부작입니다. 마블 애니메이션 시리즈로, 피터가 2학년에 올라간 뒤의 이야기를 다룹니다."
        },
        {
          "q": "등급은 어떻게 되나요?",
          "a": "한국 등급은 12+, 미국 등급은 TV-PG입니다. 애니메이션 슈퍼히어로 성장물이며 심비오트와 여러 빌런이 등장하는 시즌입니다."
        },
        {
          "q": "주요 출연진과 제작진은 누구인가요?",
          "a": "허드슨 테임스가 피터 파커, 찰리 콕스가 데어데블, 콜먼 도밍고가 노먼 오스본을 맡습니다. 연출은 스튜 리빙스턴과 리자 싱어, 헤드라이터는 제프 트래멀입니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into this season",
      "points": [
        {
          "h": "Sophomore year, with a darker variable",
          "t": "Season 2 does not begin only with Peter moving up a school year. Sinister forces are gathering, including the alien symbiote seeded through season 1, and that presence now speaks to Peter directly. The season therefore moves beyond introducing another villain and toward a harder question: how does Peter confront a darker possibility inside himself? The interest lies in holding the brightness of a coming-of-age story and the threat of the symbiote in the same frame."
        },
        {
          "h": "Why “Peter is not alone” matters",
          "t": "The synopsis stresses Lonnie, Harry, Nico and Gwen because Peter’s fight is not meant to remain a solo hero story. Each friend is pushed into a transformation of their own, and those changes test the loyalties around him. With Gwen Stacy active as Ghost-Spider and Charlie Cox’s Daredevil entering the season, Peter’s network widens at the same time as it becomes less stable — a useful tension for a series about growing up in public."
        },
        {
          "h": "Classic villains, and continuity behind the camera",
          "t": "Doctor Octopus, the Lizard, Rhino and Electro arriving together is more than fan service. Season 1 ended before Otto Octavius hardened into a villain, so the season’s question is when an adult who stood on Peter’s side becomes an enemy. Directors Stu Livingston and Liza Singer and head writer Jeff Trammell return, as does the approach praised for translating 1960s Amazing Spider-Man texture into 3D, making change and continuity easy to watch at once."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "spider-man-beyond-the-spider-verse",
          "why": "The trilogy finale dated June 18, 2027 for IMAX and theatres, taking the Spider-Man animation thread from series to cinema."
        },
        {
          "slug": "the-one-piece",
          "why": "A seven-episode Netflix animated series dated February 4, 2027, widening the coming-of-age and adventure mood into another world."
        },
        {
          "slug": "sakamoto-days-2",
          "why": "A Netflix animated second season dated January 18, 2027, making it an easy same-month series to schedule next."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When and where does season 2 arrive?",
          "a": "It arrives on Disney+ on January 13, 2027, with ten episodes. The Marvel Animation series follows Peter into sophomore year."
        },
        {
          "q": "What is the rating?",
          "a": "It is rated 12+ in Korea and TV-PG in the US. It is an animated superhero coming-of-age season featuring the symbiote and several villains."
        },
        {
          "q": "Who stars and who makes it?",
          "a": "Hudson Thames plays Peter Parker, Charlie Cox plays Daredevil and Colman Domingo plays Norman Osborn. Stu Livingston and Liza Singer direct, with Jeff Trammell as head writer."
        }
      ]
    }
  },
  "the-one-piece": {
    "ko": {
      "deepTitle": "에디터 노트 · 이 리메이크를 보는 세 가지 눈",
      "points": [
        {
          "h": "1,100화 앞에서 멈췄던 사람을 위한 새 입구",
          "t": "이 작품의 쓸모는 분명합니다. 1999년에 시작해 지금도 이어지는 원작 애니메이션은 분량 자체가 진입 장벽인데, 이번 리메이크는 첫 50화 분량인 East Blue 사가를 7개 에피소드, 약 300분으로 다시 묶었습니다. 루피가 조로·나미·우솝·상디를 차례로 만나 밀짚모자 해적단이 갖춰지는 구간까지라, 처음 보는 사람도 팀이 만들어지는 재미를 놓치지 않고 따라갈 수 있습니다."
        },
        {
          "h": "WIT 스튜디오가 다시 그리는 출발선",
          "t": "제작을 맡은 WIT 스튜디오는 《진격의 거인》 1~3기와 《스파이 패밀리》를 만든 곳이고, 연출은 코이즈카 마사시, 각본 구성은 다키시모토 타쿠, 캐릭터 디자인은 아사노 쿄지와 혼다 타카토시가 맡았습니다. 슈에이샤·후지TV·토에이 애니메이션이 함께 제작에 이름을 올린 만큼, 원작의 출발선을 어떤 속도와 그림으로 다시 세울지가 관전 포인트입니다."
        },
        {
          "h": "2월 4일 전편 공개, 그리고 세 개의 원피스",
          "t": "공개 방식도 입문자에게 친절합니다. 2027년 2월 4일 넷플릭스에 7개 에피소드가 한꺼번에 올라와 주말에 몰아보기 좋고, 같은 해 실사판 시즌 3도 예고돼 있어 만화·리메이크 애니메이션·실사판이 동시에 도는 해가 됩니다. 영어 음성은 루피 역 자이리를 비롯해 새로 캐스팅됐으니, 익숙한 장면을 새 목소리로 듣는 재미도 있습니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "steel-ball-run",
          "why": "넷플릭스 애니메이션 시리즈로 2027년 6월 25일부터 12화가 매주 금요일 공개됩니다. 긴 원작을 애니메이션으로 따라가는 또 다른 방식을 나란히 볼 수 있습니다."
        },
        {
          "slug": "one-piece-film-god-valley",
          "why": "2027년 8월 6일 일본 극장 개봉 예정인 애니메이션 모험·액션 장편입니다. 리메이크로 출발선을 확인한 뒤 극장판으로 이어 가기 좋은 같은 세계의 작품입니다."
        },
        {
          "slug": "sakamoto-days-2",
          "why": "넷플릭스 액션·코미디 애니메이션 시즌 2로 2027년 1월 18일 공개됩니다. 2월 4일 이 작품이 오기 전에 넷플릭스 애니메이션 흐름을 이어 두기 좋습니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《THE ONE PIECE》는 언제, 어디서 볼 수 있나요?",
          "a": "2027년 2월 4일 넷플릭스에 공개됩니다. 총 7부작 약 300분 분량이며, 에피소드가 나뉘어 올라오는 방식이 아니라 전편이 한꺼번에 공개되는 일정입니다."
        },
        {
          "q": "원작 애니메이션을 처음부터 다 봐야 이해할 수 있나요?",
          "a": "그럴 필요가 없습니다. 이 작품은 1화부터 다시 시작하는 리메이크로, 첫 50화인 East Blue 사가를 7개 에피소드에 담아 루피가 동료들을 모아 해적단을 만드는 구간까지를 보여 줍니다."
        },
        {
          "q": "누가 만들고, 영어 음성에는 누가 참여하나요?",
          "a": "WIT 스튜디오가 제작하고 코이즈카 마사시가 연출하며, 슈에이샤·후지TV·토에이 애니메이션이 함께합니다. 영어 음성은 루피 역 자이리, 조로 역 조너선 하 등 새로 캐스팅된 목소리로 들을 수 있습니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into this remake",
      "points": [
        {
          "h": "A new way in for anyone stopped by 1,100 episodes",
          "t": "The point of this remake is easy to state. The original anime began in 1999 and is still running, so its sheer length keeps newcomers out; this version retells the first 50 chapters, the East Blue saga, in seven episodes and about 300 minutes. It runs until Luffy has gathered Zoro, Nami, Usopp and Sanji and the Straw Hats exist, so a first-time viewer still gets the pleasure of watching the crew come together."
        },
        {
          "h": "WIT Studio redraws the starting line",
          "t": "WIT Studio, which made Attack on Titan seasons 1–3 and Spy x Family, produces, with Masashi Koizuka directing, Taku Kishimoto on series composition and Kyoji Asano and Takatoshi Honda on character design. Shueisha, Fuji TV and Toei Animation are credited as partners, so the real question is the pace and the look with which this team rebuilds the story’s starting line."
        },
        {
          "h": "All seven episodes on Feb 4 — and three One Pieces at once",
          "t": "The release pattern suits newcomers too: all seven episodes arrive on Netflix on February 4, 2027, ready for a weekend run, and the live-action series returns for season 3 the same year, making 2027 a year when the manga, the remake and the live-action version run side by side. The English dub is newly cast, with Zyri as Luffy, so familiar scenes come with unfamiliar voices."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "steel-ball-run",
          "why": "A Netflix anime series whose twelve episodes arrive weekly on Fridays from June 25, 2027 — another way of following a long-running manga in animated form, worth setting beside this remake."
        },
        {
          "slug": "one-piece-film-god-valley",
          "why": "An animated adventure-action feature opening in Japanese theatres on August 6, 2027. Once the remake has reset the starting line, this is the same world at feature-film scale."
        },
        {
          "slug": "sakamoto-days-2",
          "why": "Season 2 of the Netflix action-comedy anime, arriving January 18, 2027 — a good way to keep a Netflix anime run going before this series lands on February 4."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When and where can I watch THE ONE PIECE?",
          "a": "It arrives on Netflix on February 4, 2027. There are seven episodes running about 300 minutes in total, and they are released all at once rather than week by week."
        },
        {
          "q": "Do I need to have seen the original anime first?",
          "a": "No. This is a remake that starts again from the beginning, compressing the first 50 chapters — the East Blue saga — into seven episodes that end with Luffy’s crew assembled."
        },
        {
          "q": "Who made it, and who voices the English dub?",
          "a": "WIT Studio produces and Masashi Koizuka directs, with Shueisha, Fuji TV and Toei Animation as partners. The English dub is newly cast, including Zyri as Luffy and Jonathon Ha as Zoro."
        }
      ]
    }
  },
  "angry-birds-movie-3": {
    "ko": {
      "deepTitle": "에디터 노트 · 이 세 번째 극장판을 보는 세 가지 눈",
      "points": [
        {
          "h": "섬을 구한 다음 숙제는 아빠 노릇",
          "t": "두 번이나 섬을 구한 레드에게 이번 편이 건네는 과제는 적과의 싸움이 아니라 육아입니다. 실버와의 사이에서 태어난 딸을 키우고 아이들의 학교 생활이 엉망이 되는 일상 속에서, 섬을 다시 위협하는 무언가가 나타나자 가족이 처음으로 한 팀이 됩니다. 영웅담을 가족 이야기로 비틀어 놓은 지점이 7년 만에 돌아온 시리즈의 새 얼굴입니다."
        },
        {
          "h": "코미디 배우들로 채운 새 목소리들",
          "t": "레드 역 제이슨 수데이키스, 척 역 조시 게드, 밤 역 대니 맥브라이드, 실버 역 레이첼 블룸 등 익숙한 목소리는 그대로 돌아오고, 새 캐릭터 쪽은 코미디 인재로 채웠습니다. 〈SNL〉의 마르셀로 에르난데스와 팀 로빈슨, 유튜버 미스터비스트까지 섞여 있어, 대사 장면의 웃음은 원작 게임의 몸개그와는 다른 결로 작동할 것으로 보입니다."
        },
        {
          "h": "크리스마스 연휴에 맞춘 96분",
          "t": "2019년 2부 이후 7년 만의 세 번째 극장판으로, 연출은 전편들을 맡은 존 라이스가 이어받았습니다. 2026년 12월 23일 개봉해 크리스마스 연휴와 맞물리고, 러닝타임은 아이와 함께 보기 부담 없는 96분입니다. 주제가는 지수의 'Sun Showers'이며, 영어 원판과 더빙판이 같은 날 나란히 걸립니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "shrek-5",
          "why": "2027년 6월 30일 미국 개봉 예정인 드림웍스 애니메이션 판타지 코미디입니다. 오래 쉬었다 돌아오는 극장 애니메이션 시리즈를 이어서 챙기기 좋은 작품입니다."
        },
        {
          "slug": "sonic-the-hedgehog-4",
          "why": "2027년 3월 19일 북미 개봉, 국내에서도 같은 달 개봉하는 실사·CG 액션 모험입니다. 게임에서 출발한 가족 영화라는 공통점으로 나란히 보기 좋습니다."
        },
        {
          "slug": "ice-age-boiling-point",
          "why": "2027년 2월 5일 개봉 예정인 애니메이션 모험·코미디 장편입니다. 연휴 극장 애니메이션을 본 뒤 다음 가족 영화 일정을 미리 잡아 두기 좋은 작품입니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《앵그리버드 더 무비 3》는 언제 개봉하고 몇 분인가요?",
          "a": "2026년 12월 23일 극장 개봉하며 러닝타임은 96분입니다. 크리스마스 연휴에 맞춘 일정이고, 영어 원판과 더빙판이 같은 날 나란히 상영되는 것으로 안내돼 있습니다."
        },
        {
          "q": "등급은 어떻게 되나요? 아이와 함께 봐도 될까요?",
          "a": "국내 등급은 전체관람가, 미국 등급은 PG입니다. 96분짜리 애니메이션 코미디 어드벤처라 연휴에 아이와 함께 극장에서 보기 좋은 길이와 등급으로 맞춰져 있습니다."
        },
        {
          "q": "누가 연출하고 어떤 목소리들이 돌아오나요?",
          "a": "전편들을 맡은 존 라이스가 연출하고 로비오 애니메이션과 DNEG 애니메이션이 제작, 파라마운트가 배급합니다. 제이슨 수데이키스, 조시 게드, 대니 맥브라이드, 레이첼 블룸이 돌아오고 팀 로빈슨과 미스터비스트 등이 새로 합류합니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into the third film",
      "points": [
        {
          "h": "After saving the island, the job is being a dad",
          "t": "Red has saved the island twice, so this film hands him a different assignment: parenthood. He and Silver have a daughter, school mornings keep going wrong, and when something starts threatening the island again the family has to work as a team for the first time. Bending the hero story into a family story is the new face of a series returning after seven years."
        },
        {
          "h": "New voices drawn from the comedy bench",
          "t": "The familiar voices return — Jason Sudeikis as Red, Josh Gad as Chuck, Danny McBride as Bomb and Rachel Bloom as Silver — while the new characters are cast from comedy rather than star power. With SNL’s Marcello Hernandez, Tim Robinson and MrBeast in the mix, the dialogue scenes should land differently from the slapstick of the games."
        },
        {
          "h": "Ninety-six minutes timed for the Christmas break",
          "t": "This is the third film and the first since the second in 2019, with John Rice, who directed the earlier films, back in charge. It opens on December 23, 2026 for the Christmas break at an easy 96 minutes, Jisoo’s ‘Sun Showers’ is the new song, and the English-language and dubbed versions open on the same day."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "shrek-5",
          "why": "DreamWorks’ animated fantasy comedy, opening in the US on June 30, 2027 — another theatrical animation series returning after a long break, and the natural next date to save."
        },
        {
          "slug": "sonic-the-hedgehog-4",
          "why": "A live-action and CG action adventure opening in North America on March 19, 2027, with a Korean release the same month — the same game-to-family-film route this series took."
        },
        {
          "slug": "ice-age-boiling-point",
          "why": "An animated adventure-comedy feature opening February 5, 2027, and a sensible next family-film date to pencil in after the Christmas theatrical run."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When does The Angry Birds Movie 3 open, and how long is it?",
          "a": "It opens in theatres on December 23, 2026 and runs 96 minutes, timed for the Christmas break, with the English-language and dubbed versions opening on the same day."
        },
        {
          "q": "What is the rating? Is it suitable for children?",
          "a": "It is rated for all audiences in Korea and PG in the US. At 96 minutes as an animated comedy adventure, it is sized and rated for a family trip to the cinema over the holidays."
        },
        {
          "q": "Who directs it, and which voices return?",
          "a": "John Rice, who directed the earlier films, is back, with Rovio Animation and DNEG Animation producing and Paramount distributing. Jason Sudeikis, Josh Gad, Danny McBride and Rachel Bloom return, joined by Tim Robinson, MrBeast and others."
        }
      ]
    }
  },
  "shrek-5": {
    "ko": {
      "deepTitle": "에디터 노트 · 17년 만의 다섯 번째 이야기를 보는 세 가지 눈",
      "points": [
        {
          "h": "다 자란 세 쌍둥이와 떠나는 도시 여행",
          "t": "이번 이야기의 무대는 늪이 아니라 도시 '퍼더 퍼더 어웨이'입니다. 슈렉과 동키가 그곳으로 향하는데, 슈렉과 피오나의 세 쌍둥이가 다 자라 함께 움직이는 만큼 슈렉의 역할도 영웅에서 가족을 챙기는 아버지로 옮겨 갑니다. 2010년 〈슈렉 포에버〉 이후 처음 돌아온 정식 속편이 세대의 변화를 이야기의 중심에 둔 셈입니다."
        },
        {
          "h": "원년 목소리 위에 얹힌 새 세대",
          "t": "마이크 마이어스, 에디 머피, 카메론 디아즈라는 원년 성우진은 그대로 돌아오고, 그 위에 새 세대가 얹힙니다. 젠다야가 딸 펠리시아를, 〈SNL〉의 마르셀로 에르난데스와 스카일러 기손도가 아들 퍼거스와 파클을 맡아, 익숙한 목소리와 새 목소리가 한 가족 안에서 부딪히는 구도가 만들어집니다."
        },
        {
          "h": "두 번 밀린 끝에 정해진 2027년 6월 30일",
          "t": "연출은 시리즈 단골인 월트 도른과 콘래드 버넌, 각본은 〈보스 베이비〉의 마이클 매컬러스가 2016년부터 써 온 이야기입니다. 일루미네이션의 크리스 멜레단드리가 프로듀서로 붙어 그림의 질감과 유머의 리듬이 달라질 것으로 보이고, 개봉일은 2026년 7월 1일에서 12월 23일을 거쳐 2027년 6월 30일(미국)로 두 번 밀린 끝에 정해졌습니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "angry-birds-movie-3",
          "why": "2026년 12월 23일 개봉하는 96분짜리 애니메이션 코미디 어드벤처로 전체관람가입니다. 오래 쉬었다 돌아오는 시리즈라는 점에서 이 작품과 나란히 챙기기 좋습니다."
        },
        {
          "slug": "ice-age-boiling-point",
          "why": "2027년 2월 5일 개봉 예정인 애니메이션 모험·코미디 장편입니다. 여름 개봉을 기다리는 동안 극장 애니메이션 일정을 이어 가기 좋은 작품입니다."
        },
        {
          "slug": "gatto",
          "why": "국내 2027년 3월 10일, 미국 3월 5일 개봉하는 애니메이션 판타지 장편입니다. 2027년 극장 애니메이션의 흐름을 봄부터 여름까지 이어서 보기 좋습니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《슈렉 5》는 언제 개봉하나요?",
          "a": "미국 개봉일은 2027년 6월 30일입니다. 원래 2026년 7월 1일이었다가 12월 23일로, 다시 2027년 6월 30일로 두 번 밀린 끝에 정해진 일정이며 국내 일정은 아직 따로 확인되지 않았습니다."
        },
        {
          "q": "전작 이후 얼마나 만에 돌아오는 속편인가요?",
          "a": "2010년 〈슈렉 포에버〉 이후 17년 만의 정식 속편이자 다섯 번째 이야기입니다. 슈렉과 피오나의 세 쌍둥이가 다 자란 시점에서 이야기가 시작되는 만큼 시간의 흐름 자체가 소재가 됩니다."
        },
        {
          "q": "성우진과 제작진은 어떻게 되나요?",
          "a": "마이크 마이어스, 에디 머피, 카메론 디아즈가 돌아오고 젠다야, 스카일러 기손도, 마르셀로 에르난데스가 자녀 세대로 합류합니다. 연출은 월트 도른과 콘래드 버넌, 각본은 마이클 매컬러스, 음악은 존 파월입니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into the fifth film, 17 years on",
      "points": [
        {
          "h": "A trip to the city with three grown-up triplets",
          "t": "The setting this time is not the swamp but the city of Further Further Away, where Shrek and Donkey are headed — and because Shrek and Fiona’s triplets are grown and along for the trip, Shrek’s job shifts from hero to father keeping a family together. The first proper sequel since Shrek Forever After in 2010 puts that generational change at its centre."
        },
        {
          "h": "A new generation layered over the original voices",
          "t": "Mike Myers, Eddie Murphy and Cameron Diaz all return, and a new generation is layered on top of them: Zendaya voices Felicia, Shrek and Fiona’s daughter, while SNL’s Marcello Hernández and Skyler Gisondo play Fergus and Farkle. The familiar voices and the new ones meet inside a single family."
        },
        {
          "h": "June 30, 2027, after two delays",
          "t": "Series veterans Walt Dohrn and Conrad Vernon direct from a Michael McCullers script in development since 2016, and Illumination’s Chris Meledandri produces, so the surfaces and comic timing should differ from the 2010 film. The date slipped twice — from July 1, 2026 to December 23, 2026, then to June 30, 2027 in the US."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "angry-birds-movie-3",
          "why": "A 96-minute animated comedy adventure opening December 23, 2026 and rated for all audiences in Korea — another series returning after a long break, worth tracking beside this one."
        },
        {
          "slug": "ice-age-boiling-point",
          "why": "An animated adventure-comedy feature opening February 5, 2027, which keeps the theatrical animation calendar going while the summer release approaches."
        },
        {
          "slug": "gatto",
          "why": "An animated fantasy feature opening March 5, 2027 in the US and March 10 in Korea — a way to follow the 2027 theatrical animation slate from spring into summer."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When does Shrek 5 open?",
          "a": "The US release date is June 30, 2027. It slipped twice, from July 1, 2026 to December 23, 2026 and then to June 30, 2027, and no separate Korean date has been confirmed yet."
        },
        {
          "q": "How long has it been since the previous film?",
          "a": "It is the fifth film and the first proper sequel in 17 years, since Shrek Forever After in 2010, and it begins with Shrek and Fiona’s triplets grown up, so the passing of time is part of the story."
        },
        {
          "q": "Who voices it, and who made it?",
          "a": "Mike Myers, Eddie Murphy and Cameron Diaz return, with Zendaya, Skyler Gisondo and Marcello Hernández as the children. Walt Dohrn and Conrad Vernon direct, Michael McCullers wrote the screenplay and John Powell composed the score."
        }
      ]
    }
  },
  "cliff-booth": {
    "ko": {
      "deepTitle": "에디터 노트 · 이 영화를 보는 세 가지 눈",
      "points": [
        {
          "h": "타란티노의 문장을 핀처의 호흡으로",
          "t": "각본은 쿠엔틴 타란티노, 연출은 데이비드 핀처라는 조합 자체가 이 영화의 첫 번째 볼거리입니다. 230쪽 각본에서 60쪽을 덜어냈다는 이야기처럼, 길게 이어지는 대사보다 장면의 긴장을 조이는 쪽으로 무게가 실린 143분입니다. 두 감독의 습관이 한 영화 안에서 어떻게 부딪히고 섞이는지를 지켜보는 재미가 큽니다."
        },
        {
          "h": "필요 없어진 사람의 초상",
          "t": "배경은 1977년 로스앤젤레스, 〈원스 어폰 어 타임… 인 할리우드〉에서 8년이 흐른 시점입니다. 스턴트맨 일을 놓은 클리프 부스는 바텐더와 영사기사로 먹고살며 할리우드의 뒷수습을 하는 해결사로 살아가는데, 그래서 이 영화는 액션보다 쓸모가 사라져 가는 직업과 그 자리에 남은 사람을 그리는 초상에 가깝습니다."
        },
        {
          "h": "극장에서 먼저, 스트리밍에서 다시",
          "t": "국내에서는 12월 9일 IMAX로 먼저 개봉했고 12월 23일 넷플릭스에 공개됩니다. 큰 화면으로 시대의 질감을 먼저 확인한 뒤, 스트리밍에서는 의상과 미술을 천천히 다시 보는 재관람이 어울리는 작품입니다. 브래드 피트와 함께 엘리자베스 데비키, 스콧 칸, 칼라 구지노, 야히아 압둘마틴 2세, 피터 웰러가 출연합니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "the-take",
          "why": "2027년 1월 15일 공개되는 넷플릭스 범죄 스릴러로 러닝타임은 1시간 45분입니다. 범죄 장르를 다른 온도로 이어 보고 싶을 때 나란히 두기 좋은 작품입니다."
        },
        {
          "slug": "ray-gunn",
          "why": "2026년 12월 18일 공개되는 넷플릭스 애니메이션 SF 누아르로 1시간 59분, PG 등급입니다. 같은 달 넷플릭스에서 시대의 그림자를 다루는 또 다른 방식을 볼 수 있습니다."
        },
        {
          "slug": "avengers-doomsday",
          "why": "2026년 12월 16일 국내 개봉하는 IMAX·극장 히어로 SF 액션으로 12세 이상 관람가입니다. 같은 달 극장의 큰 화면과 스트리밍 신작을 번갈아 챙기기 좋습니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《클리프 부스의 더 뻔뻔한 모험》은 언제, 어디서 볼 수 있나요?",
          "a": "국내에서는 12월 9일 IMAX로 먼저 개봉했고, 2026년 12월 23일 넷플릭스에 공개됩니다. 러닝타임은 143분이며 극장과 스트리밍을 오가며 보기 좋은 일정으로 짜여 있습니다."
        },
        {
          "q": "등급은 어떻게 되나요?",
          "a": "국내 등급은 청소년관람불가, 미국 등급은 R입니다. 범죄·코미디 드라마 장르의 143분짜리 장편이라, 가볍게 틀어 두기보다 시간을 잡고 보는 쪽이 어울립니다."
        },
        {
          "q": "누가 만들고 누가 출연하나요?",
          "a": "데이비드 핀처가 연출하고 쿠엔틴 타란티노가 각본을 썼습니다. 브래드 피트가 클리프 부스를 맡고 엘리자베스 데비키, 스콧 칸, 칼라 구지노, 야히아 압둘마틴 2세, 피터 웰러가 함께 출연합니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into this film",
      "points": [
        {
          "h": "Tarantino’s sentences at Fincher’s tempo",
          "t": "The pairing is the first thing to watch: Quentin Tarantino wrote it and David Fincher directed it. Fincher reportedly cut roughly 60 pages from a 230-page script, so the weight falls on tightening tension rather than letting dialogue run, across 143 minutes. Watching two directors’ habits collide and blend inside one film is much of the pleasure."
        },
        {
          "h": "A portrait of a man Hollywood stopped needing",
          "t": "It is Los Angeles in 1977, eight years after Once Upon a Time… in Hollywood. Done with stunting, Cliff Booth tends bar, runs a projector and fixes Hollywood’s problems for people who can pay, which makes this less an action film than a portrait of a trade whose usefulness is disappearing and the man left standing in its place."
        },
        {
          "h": "Theatres first, then a second pass on streaming",
          "t": "In Korea it opened in IMAX on December 9 before reaching Netflix on December 23, 2026 — a good order for this one, since the big screen gives you the period texture first and streaming suits a slower second look at costume and production design. Brad Pitt is joined by Elizabeth Debicki, Scott Caan, Carla Gugino, Yahya Abdul-Mateen II and Peter Weller."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "the-take",
          "why": "A Netflix crime thriller arriving January 15, 2027 at 1 hour 45 minutes — the crime genre at a different temperature, and a natural companion piece on the same service."
        },
        {
          "slug": "ray-gunn",
          "why": "A Netflix animated sci-fi noir arriving December 18, 2026, running 1 hour 59 minutes and rated PG — another December Netflix title built out of period shadow, handled very differently."
        },
        {
          "slug": "avengers-doomsday",
          "why": "A superhero sci-fi action feature in IMAX and theatres from December 16, 2026, rated 12+ in Korea — the big-screen half of the same month’s viewing, beside this streaming release."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When and where can I watch The Further Mis-Adventures of Cliff Booth?",
          "a": "In Korea it opened in IMAX on December 9 and reaches Netflix on December 23, 2026. It runs 143 minutes, and the schedule suits seeing it once on a big screen and again on streaming."
        },
        {
          "q": "What is the rating?",
          "a": "It is rated 19+ in Korea and R in the US. As a 143-minute crime comedy-drama, it asks for an evening set aside rather than background viewing."
        },
        {
          "q": "Who made it and who stars?",
          "a": "David Fincher directed and Quentin Tarantino wrote the screenplay. Brad Pitt plays Cliff Booth, alongside Elizabeth Debicki, Scott Caan, Carla Gugino, Yahya Abdul-Mateen II and Peter Weller."
        }
      ]
    }
  },
  "disneys-oswald": {
    "ko": {
      "deepTitle": "에디터 노트 · 100년 만에 돌아온 토끼를 보는 세 가지 눈",
      "points": [
        {
          "h": "미키보다 먼저 태어난 캐릭터의 귀환",
          "t": "오스왈드는 미키 마우스보다 앞선 1927년, 월트 디즈니가 만든 첫 만화 캐릭터입니다. 1920년대 이후 세상에서 사라졌던 '행운의 토끼'가 지진을 계기로 다시 모습을 드러내고 중학생 제이크와 친구들이 그 적응을 돕는다는 설정은, 탄생 100주년인 2027년에 이 캐릭터를 다시 부르는 이유를 이야기 안에 그대로 녹여 넣었습니다."
        },
        {
          "h": "흑백 고무호스 애니메이션이 실사 속으로",
          "t": "예고편 속 오스왈드는 색을 입히지 않은 흑백 고무호스 애니메이션 그대로 실사 화면을 누빕니다. 슈퍼마켓의 채소가 1920년대 만화로 변하고, 다람쥐와 이야기하고 피아노 건반 위를 뛰어다니며, 후반부에는 아이들과 디즈니랜드의 스토리북 랜드와 헌티드 맨션을 지나는 구성이라 《누가 로저 래빗을 모함했나》의 계보를 잇는 하이브리드로 읽힙니다."
        },
        {
          "h": "존 파브로와 세 편짜리 스페셜 이벤트",
          "t": "기획·각본·연출은 《아이언맨》 《정글북》 《만달로리안》의 존 파브로가 모두 맡고 주드 웽과 앤드루 R. 존스가 공동 연출로 함께합니다. 긴 시즌이 아니라 3부작 스페셜 이벤트로 2027년 2월 17일 디즈니+에 전편이 한꺼번에 공개되며, 스티브 마틴이 마술용품점 주인으로 특별 출연하고 캐스린 한과 앨버트 브룩스가 함께합니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "narnia-magicians-nephew",
          "why": "2027년 2월 12일 극장 개봉하는 판타지 모험 장편으로 미국 등급은 PG입니다. 같은 달, 오래된 이야기의 출발점을 다시 여는 작품을 나란히 챙기기 좋습니다."
        },
        {
          "slug": "your-friendly-neighborhood-spider-man-season-2",
          "why": "2027년 1월 13일 디즈니+에서 공개되는 애니메이션 10부작으로 국내 12세 이상, 미국 TV-PG입니다. 같은 플랫폼의 애니메이션 흐름을 이어서 보기 좋습니다."
        },
        {
          "slug": "gatto",
          "why": "국내 2027년 3월 10일, 미국 3월 5일 개봉하는 애니메이션 판타지 장편입니다. 손그림 질감의 애니메이션을 극장에서도 이어 보고 싶을 때 좋은 다음 일정입니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《오스왈드》는 언제, 어디서 볼 수 있나요?",
          "a": "2027년 2월 17일 디즈니+에서 공개됩니다. 긴 시즌이 아니라 3부작 스페셜 이벤트이며, 세 편이 나뉘어 올라오지 않고 전편이 같은 날 한꺼번에 공개되는 방식입니다."
        },
        {
          "q": "오스왈드는 어떤 캐릭터인가요?",
          "a": "1927년 월트 디즈니가 만든 '행운의 토끼'로, 미키 마우스보다 먼저 등장한 디즈니의 첫 만화 캐릭터입니다. 이번 작품은 탄생 100주년인 2027년에 맞춰 약 100년 만에 돌아온 오스왈드의 적응기를 그립니다."
        },
        {
          "q": "누가 만들고 누가 출연하나요?",
          "a": "존 파브로가 기획·각본·연출을 맡고 주드 웽과 앤드루 R. 존스가 공동 연출합니다. 라비 캐벗코니어스가 제이크를 맡고, 캐스린 한과 앨버트 브룩스, 마술용품점 주인 역의 스티브 마틴이 함께 출연합니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into the rabbit’s return, a century on",
      "points": [
        {
          "h": "The character who came before Mickey returns",
          "t": "Oswald predates Mickey Mouse: Walt Disney created the Lucky Rabbit in 1927 as his first cartoon star. The premise — hidden away since the 1920s, freed by an earthquake, then helped through the modern world by a middle-school boy named Jake and his friends — folds the reason for reviving him in his centenary year, 2027, directly into the story itself."
        },
        {
          "h": "Black-and-white rubber-hose animation inside live action",
          "t": "In the trailer Oswald keeps his uncoloured black-and-white rubber-hose look while moving through live-action spaces: vegetables in a supermarket turn into 1920s cartoons, he chats with a squirrel and runs across piano keys, and late on the kids follow him through Disneyland’s Storybook Land and Haunted Mansion. It reads as a deliberate heir to Who Framed Roger Rabbit."
        },
        {
          "h": "Jon Favreau and a three-episode special event",
          "t": "Jon Favreau of Iron Man, The Jungle Book and The Mandalorian created, wrote and directed it, with Jude Weng and Andrew R. Jones as co-directors. Rather than a long season it is a three-episode special event, released all at once on Disney+ on February 17, 2027, with Steve Martin as a magic-shop shopkeeper alongside Kathryn Hahn and Albert Brooks."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "narnia-magicians-nephew",
          "why": "A fantasy adventure feature opening in theatres on February 12, 2027 and rated PG in the US — another February title reopening the starting point of a much older story."
        },
        {
          "slug": "your-friendly-neighborhood-spider-man-season-2",
          "why": "Ten animated episodes arriving on Disney+ on January 13, 2027, rated 12+ in Korea and TV-PG in the US — the same platform’s animation slate, a month earlier."
        },
        {
          "slug": "gatto",
          "why": "An animated fantasy feature opening March 5, 2027 in the US and March 10 in Korea, for anyone who wants to follow hand-drawn texture from streaming into a theatre."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When and where can I watch Oswald?",
          "a": "It arrives on Disney+ on February 17, 2027. It is a three-episode special event rather than a long season, and all three episodes are released on the same day."
        },
        {
          "q": "Who is Oswald?",
          "a": "Oswald the Lucky Rabbit was created by Walt Disney in 1927, before Mickey Mouse, as Disney’s first cartoon star. This series, timed to his centenary in 2027, follows his return after roughly a hundred years away."
        },
        {
          "q": "Who made it and who stars?",
          "a": "Jon Favreau created, wrote and directed it, with Jude Weng and Andrew R. Jones co-directing. Ravi Cabot-Conyers plays Jake, alongside Kathryn Hahn, Albert Brooks and Steve Martin as a magic-shop shopkeeper."
        }
      ]
    }
  },
  "avengers-doomsday": {
    "ko": {
      "deepTitle": "에디터 노트 · 이 마지막 전쟁을 보는 세 가지 눈",
      "points": [
        {
          "h": "아이언맨의 얼굴로 돌아온 악당",
          "t": "이 영화의 가장 큰 실험은 캐스팅 그 자체입니다. 아이언맨으로 사랑받던 로버트 다우니 주니어가 이번에는 가면을 쓴 악당 닥터 둠으로 돌아오는데, 같은 얼굴이 정반대 역할을 맡을 때 관객이 무엇을 느끼는지가 이야기의 긴장을 만듭니다. 예고편이 그 얼굴을 일부러 오래 보여 주지 않는 것도 그 실험의 일부로 읽힙니다."
        },
        {
          "h": "멀티버스가 캐스팅으로 작동하는 순간",
          "t": "은퇴한 스티브 로저스의 마당에 다른 세계관의 우주선이 내려앉는 장면에서 출발해, 어벤져스와 판타스틱 4, 엑스맨이 서로 다른 우주에서 한자리에 모입니다. 멀티버스가 설명이 아니라 얼굴들의 만남으로 작동하는 만큼, 지난 20년 마블 영화의 시간이 한 화면에 겹치는 순간이 이 작품의 중심 장면이 됩니다."
        },
        {
          "h": "세계 최초 개봉, 스포일러와의 경주",
          "t": "한국이 12월 16일로 세계 최초 개봉이고 북미는 12월 18일입니다. IMAX·극장 개봉작이라 큰 화면에서 볼 가치가 있는 동시에, 스포일러를 피하려면 개봉 첫 주말이 사실상 마지막 기회가 됩니다. 연출은 안소니 루소와 조 루소, 각본은 스티븐 맥피리와 마이클 월드론이 맡았습니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "spider-man-beyond-the-spider-verse",
          "why": "2027년 6월 18일 IMAX·극장 개봉 예정인 애니메이션 슈퍼히어로 장편입니다. 여러 세계가 겹치는 히어로 이야기를 애니메이션의 방식으로 이어 볼 수 있습니다."
        },
        {
          "slug": "your-friendly-neighborhood-spider-man-season-2",
          "why": "2027년 1월 13일 디즈니+에서 공개되는 애니메이션 10부작으로 국내 12세 이상, 미국 TV-PG입니다. 극장의 큰 전쟁 뒤에 시리즈로 히어로 이야기를 이어 가기 좋습니다."
        },
        {
          "slug": "sonic-the-hedgehog-4",
          "why": "2027년 3월 19일 북미 개봉, 국내에서도 같은 달 개봉하는 실사·CG 액션 모험입니다. 극장 블록버스터 일정을 봄까지 이어서 챙기기 좋은 작품입니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《어벤져스: 둠스데이》는 언제 개봉하나요?",
          "a": "한국에서는 2026년 12월 16일 세계 최초로 개봉하고, 북미 개봉은 12월 18일입니다. IMAX와 극장에서 상영되는 장편이라, 스포일러를 피하려면 개봉 첫 주말 관람이 사실상 마지막 기회가 됩니다."
        },
        {
          "q": "등급은 어떻게 되나요?",
          "a": "국내 등급은 12세 이상 관람가, 미국 등급은 PG-13입니다. 히어로·SF 액션 장르의 극장 개봉작으로, 어벤져스와 판타스틱 4, 엑스맨이 한자리에 모이는 마지막 전쟁을 그립니다."
        },
        {
          "q": "누가 연출하고 어떤 배우들이 출연하나요?",
          "a": "안소니 루소와 조 루소가 연출하고 스티븐 맥피리와 마이클 월드론이 각본을 썼습니다. 로버트 다우니 주니어, 크리스 에번스, 크리스 헴스워스, 앤서니 매키, 페드로 파스칼, 톰 히들스턴, 레티티아 라이트, 플로렌스 퓨가 출연합니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into this last war",
      "points": [
        {
          "h": "The villain wearing Iron Man’s face",
          "t": "The film’s biggest experiment is its casting. Robert Downey Jr., the face of Iron Man, returns as the masked villain Doctor Doom, and what an audience feels watching the same face play the opposite role is where much of the tension lives. The trailer deliberately withholds that face, which reads as part of the same experiment."
        },
        {
          "h": "The multiverse working as casting",
          "t": "It begins with another universe’s ship landing in the retired Steve Rogers’ yard, and from there the Avengers, the Fantastic Four and the X-Men converge from separate worlds. Because the multiverse works here as a meeting of faces rather than as exposition, the moment twenty years of Marvel films overlap in one frame becomes the centre of the film."
        },
        {
          "h": "A world premiere, and a race against spoilers",
          "t": "Korea gets the world premiere on December 16, 2026, ahead of North America on December 18, and it plays in IMAX and theatres — worth the big screen, and also a reason opening weekend is effectively the deadline if you care about spoilers. Anthony and Joe Russo direct, from a screenplay by Stephen McFeely and Michael Waldron."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "spider-man-beyond-the-spider-verse",
          "why": "An animated superhero feature opening in IMAX and theatres on June 18, 2027 — overlapping worlds and hero teams handled in animation rather than live action."
        },
        {
          "slug": "your-friendly-neighborhood-spider-man-season-2",
          "why": "Ten animated episodes arriving on Disney+ on January 13, 2027, rated 12+ in Korea and TV-PG in the US — a series-length way to keep the hero story going after the theatrical event."
        },
        {
          "slug": "sonic-the-hedgehog-4",
          "why": "A live-action and CG action adventure opening in North America on March 19, 2027, with a Korean release the same month, keeping the theatrical blockbuster calendar running into spring."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When does Avengers: Doomsday open?",
          "a": "Korea gets the world premiere on December 16, 2026, ahead of the North American release on December 18. It plays in IMAX and theatres, so opening weekend is effectively the deadline for avoiding spoilers."
        },
        {
          "q": "What is the rating?",
          "a": "It is rated 12+ in Korea and PG-13 in the US. It is a superhero sci-fi action feature bringing the Avengers, the Fantastic Four and the X-Men together for one last war."
        },
        {
          "q": "Who directs it, and who stars?",
          "a": "Anthony and Joe Russo direct, from a screenplay by Stephen McFeely and Michael Waldron. The cast includes Robert Downey Jr., Chris Evans, Chris Hemsworth, Anthony Mackie, Pedro Pascal, Tom Hiddleston, Letitia Wright and Florence Pugh."
        }
      ]
    }
  },
  "ice-age-boiling-point": {
    "ko": {
      "deepTitle": "에디터 노트 · 이 영화를 보는 세 가지 눈",
      "points": [
        {
          "h": "익숙한 목소리, 조금 달라진 그림",
          "t": "이번 편에서 가장 먼저 확인할 대목은 제작 체제의 변화입니다. 시리즈 최초로 블루 스카이 스튜디오가 아닌 20세기 애니메이션이 제작을 맡고, 실제 애니메이션은 캐나다의 바델 엔터테인먼트가 담당해 화면의 질감이 전편들과 조금 다르게 느껴질 수 있습니다. 반면 매니·시드·디에고·엘리·벅의 목소리는 레이 로마노, 존 레귀자모, 데니스 리어리, 퀸 라티파, 사이먼 페그 그대로라, 그림의 변화와 익숙한 목소리가 어떻게 맞물리는지가 관전 포인트입니다."
        },
        {
          "h": "알 하나를 옮기는 단순하고 선명한 임무",
          "t": "이야기의 출발은 잃어버린 세계 깊은 곳에서 발견된 루디 종의 마지막 알입니다. 카르노사우루스 무리가 그 알을 없애려 하고, 매니와 시드, 디에고는 알을 둥지까지 옮겨야 합니다. 목적지가 분명한 여정이라 아이들도 흐름을 놓치지 않고 따라갈 수 있고, 활화산이 길목에 놓이면서 제목의 ‘보일링 포인트’처럼 공룡과 용암이 이번 모험의 두 축을 이룹니다."
        },
        {
          "h": "스크랫이 셋으로 늘어나는 웃음의 축",
          "t": "본편의 여정과 별개로 스크랫의 존재감도 커졌습니다. 이번에는 아기 스크랫과 거대한 쥐라기 스크랫까지 함께 등장한다고 소개돼 있어, 세 스크랫이 한 화면에서 어떤 소동을 만드는지가 코미디의 또 다른 축이 됩니다. 연출은 전편들의 존 C. 동킨이 맡고 로리 포르테가 제작했으며, 2027년 2월 5일 극장 개봉으로 잡힌 여섯 번째 이야기입니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "angry-birds-movie-3",
          "why": "극장에서 만나는 애니메이션 코미디 어드벤처라는 점이 닿아 있습니다. 96분짜리 장편이라 가족 관람 후보를 나란히 놓고 고르기 좋습니다."
        },
        {
          "slug": "shrek-5",
          "why": "오래 이어진 애니메이션 시리즈의 새 이야기라는 공통점이 있습니다. 2027년 6월 30일 개봉 예정인 판타지 코미디로, 극장 애니메이션 일정을 이어서 챙기기 좋습니다."
        },
        {
          "slug": "gatto",
          "why": "같은 극장 애니메이션 라인에서 그림의 질감이 중요한 작품입니다. 국내 개봉이 2027년 3월 10일로 잡혀 있어 2월의 이 작품 뒤에 이어 보기 좋습니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《아이스 에이지: 보일링 포인트》는 언제, 어디서 개봉하나요?",
          "a": "2027년 2월 5일 극장 개봉으로 안내돼 있습니다. 시리즈의 여섯 번째 이야기이며, 장르는 애니메이션·모험·코미디로 표기돼 있습니다."
        },
        {
          "q": "기존 성우진이 그대로 돌아오나요?",
          "a": "네. 레이 로마노(매니), 존 레귀자모(시드), 데니스 리어리(디에고), 퀸 라티파(엘리), 사이먼 페그(벅)가 출연진으로 안내돼 있고, 연출은 존 C. 동킨이 맡았습니다."
        },
        {
          "q": "이번 편의 줄거리는 무엇인가요?",
          "a": "잃어버린 세계에서 발견된 루디 종의 마지막 알을 카르노사우루스 무리로부터 지켜 둥지까지 옮기는 이야기입니다. 활화산을 지나는 여정과 아기 스크랫, 쥐라기 스크랫의 등장이 함께 소개돼 있습니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into this film",
      "points": [
        {
          "h": "Familiar voices, a slightly different surface",
          "t": "The first thing to watch is the change behind the camera. This is the first film in the series not made by Blue Sky Studios: 20th Century Animation produces and Canada’s Bardel Entertainment animates, so the surfaces may look a little different from the earlier films. The voices, though, are unchanged — Ray Romano, John Leguizamo, Denis Leary, Queen Latifah and Simon Pegg return as Manny, Sid, Diego, Ellie and Buck — and how that familiarity sits on a new look is part of the interest."
        },
        {
          "h": "One egg, one clear destination",
          "t": "The story starts deep in the Lost World, where the last egg of Rudy’s species is found. A pack of carnosaurs wants it destroyed, and Manny, Sid and Diego take on carrying it to the nesting ground. It is a journey with an unmistakable destination, easy to follow, and an active volcano on the route makes dinosaurs and lava — the “boiling point” of the title — the twin engines of the adventure."
        },
        {
          "h": "Three Scrats where there was one",
          "t": "Scrat’s side of the film grows this time: he arrives accompanied by Baby Scrat and an enormous Jurassic Scrat, so whatever chaos three of them can cause becomes a second comic track beside the main journey. John C. Donkin directs, Lori Forte produces, and the sixth film in the series is set for theatres on February 5, 2027."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "angry-birds-movie-3",
          "why": "Another theatrical animated comedy adventure, at 96 minutes — a natural side-by-side option when you are choosing a family cinema trip."
        },
        {
          "slug": "shrek-5",
          "why": "Another long-running animated series returning with a new chapter: a fantasy comedy dated June 30, 2027, for keeping the theatrical animation calendar going."
        },
        {
          "slug": "gatto",
          "why": "A theatrical animated feature where the texture of the image is the draw, opening in Korean theatres on March 10, 2027 — a good follow-on after this February release."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When and where does Ice Age: Boiling Point open?",
          "a": "It is set for a theatrical release on February 5, 2027. It is the sixth film in the series, listed as animation, adventure and comedy."
        },
        {
          "q": "Does the original voice cast return?",
          "a": "Yes. Ray Romano (Manny), John Leguizamo (Sid), Denis Leary (Diego), Queen Latifah (Ellie) and Simon Pegg (Buck) are all credited, with John C. Donkin directing."
        },
        {
          "q": "What is this one about?",
          "a": "Manny, Sid and Diego carry the last egg of Rudy’s species to its nesting ground while a pack of carnosaurs tries to destroy it, past an active volcano — with Baby Scrat and a Jurassic Scrat joining Scrat this time."
        }
      ]
    }
  },
  "haikyu-vs-the-little-giant": {
    "ko": {
      "deepTitle": "에디터 노트 · 이 영화를 보는 세 가지 눈",
      "points": [
        {
          "h": "‘작은 거인’이라는 이름이 네트 양쪽에 선다",
          "t": "이번 극장판의 중심은 카라스노 고교와 가모메다이 고교의 대결, 그중에서도 히나타 쇼요와 호시우미 고라이의 정면충돌입니다. 두 사람 모두 ‘작은 거인’이라 불리는 선수라는 설정이라, 같은 별명을 가진 두 선수가 서로 다른 방식으로 그 이름을 증명해 온 과정이 한 경기 안에서 맞붙습니다. 오이코와와의 ‘쓰레기장의 결전’을 넘어선 카라스노가 봄 고교 배구에서 최강 팀으로 소개되는 가모메다이를 만나는 구도입니다."
        },
        {
          "h": "전작의 팀이 그대로 이어받는 속편",
          "t": "2024년 《극장판 하이큐!! 쓰레기장의 결전》의 속편으로, 미쓰나카 스스무가 연출과 각본을 다시 맡고 Production I.G가 제작합니다. 캐릭터 디자인은 기시다 다카히로, 음향감독은 기쿠타 히로미, 음악은 미치루, 원작은 후루다테 하루이치로 안내돼 있습니다. 원작 만화 누적 발행부수는 7,500만 부를 넘겼고 전작은 전 세계 흥행 200억 엔을 돌파했다고 소개돼, 시리즈의 규모를 가늠할 수 있습니다."
        },
        {
          "h": "새 얼굴 다섯 명과 동시 상영 스페셜",
          "t": "가모메다이 쪽에는 히루가미 사치로 역의 미야자키 유, 하쿠바 가오 역의 미야자키 다카노리를 비롯해 다섯 명의 새로운 캐스트가 공개됐습니다. 히나타 역 무라세 아유무, 호시우미 역 하나에 나쓰키의 대결에 새 선수들이 어떻게 얽히는지가 볼거리입니다. 2027년 6월 4일 일본 개봉과 같은 날 후쿠로다니 대 무지나자카를 그린 스페셜 애니메이션 〈하이큐!! 괴물들이 가는 곳〉도 함께 상영되며, 한국 개봉일은 아직 발표되지 않았습니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "spider-man-beyond-the-spider-verse",
          "why": "2027년 6월 극장에서 만나는 애니메이션 장편이라는 점이 이어집니다. 6월 18일 미국 개봉으로 안내된 슈퍼히어로 애니메이션이라 여름 극장 일정을 함께 챙기기 좋습니다."
        },
        {
          "slug": "one-piece-film-god-valley",
          "why": "일본 극장 개봉 애니메이션이라는 공통점이 있습니다. 2027년 8월 6일 일본 개봉 예정인 모험·액션 장편으로, 여름 극장 애니메이션 후보를 나란히 보기 좋습니다."
        },
        {
          "slug": "steel-ball-run",
          "why": "극장이 아닌 넷플릭스 애니메이션 시리즈로 결을 바꾸고 싶을 때 좋습니다. 2027년 6월 25일부터 매주 금요일 공개되는 12화 구성이라 같은 달에 이어 보기 좋습니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《극장판 하이큐!! VS 작은 거인》은 언제 개봉하나요?",
          "a": "2027년 6월 4일 일본 극장 개봉으로 안내돼 있습니다. 공개일과 티저 PV는 2026년 12월 20일 점프 페스타 2027에서 공개됐고, 한국 개봉일은 아직 발표되지 않았습니다."
        },
        {
          "q": "전작을 봐야 하나요?",
          "a": "이 작품은 2024년 《극장판 하이큐!! 쓰레기장의 결전》의 속편입니다. 카라스노가 오이코와와의 결전을 넘어 가모메다이와 맞붙는 이야기라, 전작을 먼저 보면 이번 경기의 위치가 더 선명해집니다."
        },
        {
          "q": "같은 날 함께 상영되는 작품이 있나요?",
          "a": "네. 후쿠로다니 대 무지나자카를 그린 스페셜 애니메이션 〈하이큐!! 괴물들이 가는 곳〉이 2027년 6월 4일 일본 개봉과 같은 날 함께 상영된다고 안내돼 있습니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into this film",
      "points": [
        {
          "h": "The same nickname on both sides of the net",
          "t": "The centre of this film is Karasuno High against Kamomedai High, and inside that match, Shoyo Hinata against Korai Hoshiumi. Both players carry the name “Little Giant”, so the game becomes a meeting of two different ways of earning the same nickname. Karasuno arrives having beaten Nekoma in the Dumpster Battle; Kamomedai, led by Hoshiumi, is presented as the strongest team in the Spring High tournament."
        },
        {
          "h": "The previous film’s team carries the sequel",
          "t": "It follows Haikyu!! The Dumpster Battle (2024), with Susumu Mitsunaka again writing and directing and Production I.G animating. Takahiro Kishida handles character design, Hiromi Kikuta is sound director, MiCHiRU writes the music, and Haruichi Furudate is credited for the original work. The manga has more than 75 million copies in print and the previous film passed 20 billion yen worldwide, which gives a sense of the series’ scale."
        },
        {
          "h": "Five new faces, plus a special on the same day",
          "t": "Five new cast members were announced on the Kamomedai side, including Yu Miyazaki as Sachiro Hirugami and Takanori Miyazaki as Gao Hakuba, around Ayumu Murase’s Hinata and Natsuki Hanae’s Hoshiumi. The film opens in Japan on June 4, 2027, the same day as the special anime Haikyu!! Where Monsters Go, covering Fukurodani against Mujinazaka. A Korean release date has not been announced."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "spider-man-beyond-the-spider-verse",
          "why": "Another animated feature in theatres in June 2027, opening in the US on June 18 — a superhero film to set beside this sports story in the summer calendar."
        },
        {
          "slug": "one-piece-film-god-valley",
          "why": "Another Japanese theatrical anime feature, an adventure-action film dated August 6, 2027 in Japan, if you are lining up the summer’s anime releases."
        },
        {
          "slug": "steel-ball-run",
          "why": "A change of format to a Netflix anime series: twelve episodes arriving weekly on Fridays from June 25, 2027, in the same month as this film’s Japanese opening."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When does Haikyu!! vs. The Little Giant open?",
          "a": "It opens in Japanese cinemas on June 4, 2027. The date and teaser PV were revealed at Jump Festa 2027 on December 20, 2026, and a Korean release date has not been announced."
        },
        {
          "q": "Should I see the previous film first?",
          "a": "This is the sequel to Haikyu!! The Dumpster Battle (2024). Karasuno faces Kamomedai after the Nekoma match, so the earlier film makes this game’s place in the tournament clearer."
        },
        {
          "q": "Is anything screening alongside it?",
          "a": "Yes. The special anime Haikyu!! Where Monsters Go, covering Fukurodani against Mujinazaka, opens the same day, June 4, 2027, in Japan."
        }
      ]
    }
  },
  "one-piece-film-god-valley": {
    "ko": {
      "deepTitle": "에디터 노트 · 이 영화를 보는 세 가지 눈",
      "points": [
        {
          "h": "루피가 아닌, 38년 전의 전설들이 주인공인 자리",
          "t": "이번 FILM 시리즈의 무대는 현재의 항해가 아니라 역사 속에서 지워진 섬 ‘갓 밸리’, 그리고 38년 전 그곳에서 벌어진 대사건입니다. 훗날 해적왕이라 불리게 되는 골 D. 로저를 비롯해 록스 D. 지벡, 몽키 D. 가프 같은 전설들이 한자리에 모였다고 소개돼 있어, 루피가 항해를 시작하기 훨씬 전의 세계를 극장에서 만나는 구성이 이 작품의 가장 큰 특징입니다."
        },
        {
          "h": "짧게만 다뤄진 ‘그날’을 채우는 영화",
          "t": "만화에서 짧게만 다뤄진 갓 밸리 사건이 극장에서 어떻게 채워질지가 기대의 핵심입니다. 티저는 “세계의 왕 따위에 관심 없어”라는 문장으로 시작한다고 안내돼 있어, 그 한마디가 누구의 어떤 선택을 가리키는지가 예고편 단계부터 궁금증을 만듭니다. 섬째 역사에서 지워 버린 날의 진실이라는 소개 문구처럼, 감춰진 과거를 여는 이야기로 자리 잡고 있습니다."
        },
        {
          "h": "RED 이후 5년, 연재 30주년을 앞둔 해의 개봉",
          "t": "2022년 《ONE PIECE FILM RED》 이후 5년 만의 FILM 시리즈 다섯 번째 작품으로, 전작 흥행은 203억 엔으로 소개돼 있습니다. 오다 에이치로가 원작과 총괄 프로듀서를 맡고 고야마 야스노리가 연출, 나카야마 도모히로가 각본을 쓰며 도에이가 배급합니다. 2027년 7월 22일 연재 30주년을 앞둔 해의 8월 6일 일본에서 개봉하고, 해외·한국 개봉 정보와 성우 캐스팅은 아직 발표되지 않았습니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "the-one-piece",
          "why": "같은 세계를 처음부터 다시 그리는 넷플릭스 애니메이션 7부작입니다. 2027년 2월 4일 전편 동시 공개로 안내돼 있어, 과거편인 이 영화와 시작점을 나란히 보기 좋습니다."
        },
        {
          "slug": "haikyu-vs-the-little-giant",
          "why": "일본 극장 개봉 애니메이션이라는 점이 이어집니다. 2027년 6월 4일 일본 개봉 예정인 스포츠·청춘 장편으로, 여름 극장 애니메이션 일정을 함께 챙기기 좋습니다."
        },
        {
          "slug": "steel-ball-run",
          "why": "극장 장편과 다른 호흡의 넷플릭스 애니메이션 시리즈입니다. 2027년 6월 25일부터 매주 금요일 공개되는 12화 구성이라 개봉 전 여름에 이어 보기 좋습니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《원피스 필름 갓 밸리》는 언제 개봉하나요?",
          "a": "2027년 8월 6일 일본 극장 개봉으로 안내돼 있습니다. 공개일과 특보 영상은 2026년 12월 20일 점프 페스타 2027 스테이지에서 공개됐고, 해외 개봉일과 한국 개봉 정보는 아직 발표되지 않았습니다."
        },
        {
          "q": "어떤 이야기를 다루나요?",
          "a": "역사 속에서 지워진 섬 갓 밸리에서 38년 전 벌어진 대사건을 다룹니다. 골 D. 로저, 록스 D. 지벡, 몽키 D. 가프 같은 전설들이 한자리에 모인 날의 진실이 중심입니다."
        },
        {
          "q": "제작진과 성우진은 어떻게 되나요?",
          "a": "오다 에이치로가 원작과 총괄 프로듀서를 맡고, 고야마 야스노리가 연출, 나카야마 도모히로가 각본을 씁니다. 성우 캐스팅은 2026년 12월 20일 티저 공개 기준으로 아직 발표되지 않았습니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into this film",
      "points": [
        {
          "h": "Not Luffy’s voyage — the legends of 38 years ago",
          "t": "This FILM entry is set not on the current voyage but on God Valley, an island erased from history, and the incident that happened there thirty-eight years ago. Gol D. Roger, the man who would be called Pirate King, is joined in the billing by figures such as Rocks D. Xebec and Monkey D. Garp. Meeting that earlier world — long before Luffy set sail — on a cinema screen is the film’s defining choice."
        },
        {
          "h": "Filling in a day the manga only sketched",
          "t": "The anticipation rests on how the God Valley incident, only briefly covered in the manga, gets filled in at feature length. The teaser is said to open on the line “I couldn’t care less about being King of the World”, which raises the question of whose choice that sentence belongs to. As the synopsis puts it, this is the truth of a day the world feared and wiped from the map."
        },
        {
          "h": "Five years after RED, in the manga’s 30th-anniversary year",
          "t": "It is the fifth FILM entry, five years after ONE PIECE FILM RED, whose gross is given as 20.3 billion yen. Eiichiro Oda is credited with the original story and as general producer, Yasunori Koyama directs, Tomohiro Nakayama writes the screenplay, and Toei distributes. It opens in Japan on August 6, 2027, after the manga’s 30th anniversary on July 22; overseas dates, a Korean release and the voice cast have not been announced."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "the-one-piece",
          "why": "The same world redrawn from the beginning: a seven-episode Netflix anime arriving all at once on February 4, 2027, to set beside this film’s dive into the past."
        },
        {
          "slug": "haikyu-vs-the-little-giant",
          "why": "Another Japanese theatrical anime feature, a sports coming-of-age film dated June 4, 2027 in Japan, for lining up the summer’s anime releases together."
        },
        {
          "slug": "steel-ball-run",
          "why": "A different rhythm in a Netflix anime series: twelve episodes weekly on Fridays from June 25, 2027, to run through the summer before this film opens."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When does One Piece Film: God Valley open?",
          "a": "It opens in Japanese cinemas on August 6, 2027. The date and teaser were unveiled at Jump Festa 2027 on December 20, 2026; an overseas date and a Korean release have not been announced."
        },
        {
          "q": "What story does it tell?",
          "a": "The incident of thirty-eight years ago on God Valley, an island erased from history, where Gol D. Roger, Rocks D. Xebec and Monkey D. Garp gathered — and the truth of that day."
        },
        {
          "q": "Who is making it, and who voices it?",
          "a": "Eiichiro Oda is credited with the original story and as general producer, Yasunori Koyama directs and Tomohiro Nakayama writes. The voice cast had not been announced as of the December 20, 2026 teaser."
        }
      ]
    }
  },
  "blue-eye-samurai-season-2": {
    "ko": {
      "deepTitle": "에디터 노트 · 이 시즌을 보는 세 가지 눈",
      "points": [
        {
          "h": "복수의 무대가 에도에서 런던으로 옮겨간다",
          "t": "시즌 2의 가장 큰 변화는 공간입니다. 푸른 눈 때문에 이방인으로 살아야 했던 여검객 미즈가 아버지일 수 있는 두 남자를 찾아 런던으로 향하면서, 검술 액션의 배경 자체가 바뀝니다. 에미상을 받은 시즌 1 이후 3년 만의 귀환이라는 소개처럼, 익숙한 그림체와 색을 유지한 채 낯선 도시에서 미즈가 어떻게 움직이는지가 이번 시즌의 첫 번째 관전 포인트입니다."
        },
        {
          "h": "일본에 남은 사람들의 이야기가 나란히 간다",
          "t": "미즈가 떠난 일본 쪽 이야기도 함께 이어집니다. 아케미와 타이겐은 새 쇼군 아래 에도성에서 살아남는 법을 찾고, 링고는 새 목적을 찾아 나선다고 소개돼 있어, 런던의 추적과 에도의 생존이 번갈아 놓이는 구조입니다. 제목의 ‘푸른 눈의 사무라이’라는 아이러니는 미즈가 일본을 떠난 뒤 더 선명해진다는 점도 함께 짚어 볼 만합니다."
        },
        {
          "h": "6부작, 그리고 2028년 완결 예고",
          "t": "이번 시즌은 6부작으로 짧게 구성됐고, 2028년 시즌 3에서 완결이 예고돼 있습니다. 창작과 각본은 앰버 노이즈미와 마이클 그린, 출연진으로는 마야 어스킨, 조지 타케이, 마시 오카, 브렌다 송, 대런 바넷, 케네스 브래너, 시무 리우, 찰리 콕스가 안내돼 있으며 제이슨 아이작스를 포함해 8명의 새 목소리가 합류했다고 소개됩니다. 한국 등급은 19세 이상, 미국 등급은 TV-MA입니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "sakamoto-days-2",
          "why": "같은 넷플릭스 애니메이션 라인에서 하루 먼저 공개되는 시즌 2입니다. 2027년 1월 18일 공개로 안내된 액션·코미디라, 1월 애니메이션 일정을 나란히 챙기기 좋습니다."
        },
        {
          "slug": "steel-ball-run",
          "why": "넷플릭스 애니메이션 시리즈를 길게 이어 보고 싶을 때 좋습니다. 2027년 6월 25일부터 매주 금요일 공개되는 12화 구성으로, 시즌제 애니메이션의 다른 호흡을 보여 줍니다."
        },
        {
          "slug": "pride-and-prejudice",
          "why": "시대극이라는 결을 실사 로맨스로 바꿔 보고 싶을 때 좋습니다. 넷플릭스 리미티드 시리즈 6부작으로 이미 전편이 공개돼 있어, 짧은 시즌 구성끼리 나란히 보기 좋습니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《푸른 눈의 사무라이》 시즌 2는 언제 공개되나요?",
          "a": "2027년 1월 19일 넷플릭스 공개로 안내돼 있습니다. 총 6부작이며, 한국 등급은 19세 이상 관람가, 미국 등급은 TV-MA입니다."
        },
        {
          "q": "시즌 2의 이야기는 어디에서 펼쳐지나요?",
          "a": "미즈는 아버지일 수 있는 두 남자를 찾아 런던으로 향하고, 일본에서는 아케미와 타이겐이 새 쇼군 아래 에도성에서 살아남는 법을 찾으며 링고가 새 목적을 찾아 나섭니다."
        },
        {
          "q": "시즌 3도 예정돼 있나요?",
          "a": "네. 이번 시즌은 6부작으로 구성됐고, 2028년 시즌 3에서 완결이 예고돼 있다고 소개됩니다. 창작과 각본은 앰버 노이즈미와 마이클 그린이 맡았습니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into this season",
      "points": [
        {
          "h": "The revenge moves from Edo to London",
          "t": "The season’s biggest change is place. Mizu, the swordmaster who has lived as an outsider because of her blue eyes, sails to London hunting the two men who might be her father, and the backdrop for the swordplay changes with her. Returning three years after the Emmy-winning first season, the series keeps its look and palette while asking how Mizu moves through an unfamiliar city."
        },
        {
          "h": "The people left in Japan carry a parallel story",
          "t": "Japan does not disappear from the frame. Akemi and Taigen learn to survive Edo Castle under a new Shogun, and Ringo searches for a new purpose, so the London hunt and the Edo struggle alternate. With Mizu out of Japan, the title’s irony sharpens: the blue-eyed samurai is now a foreigner everywhere she goes."
        },
        {
          "h": "Six episodes, with the ending set for 2028",
          "t": "This season runs to six episodes, with a third and final season set for 2028. Amber Noizumi and Michael Green are credited as creators and writers; the cast list includes Maya Erskine, George Takei, Masi Oka, Brenda Song, Darren Barnet, Kenneth Branagh, Simu Liu and Charlie Cox, and eight new voices are said to join, including Jason Isaacs. It is rated 19+ in Korea and TV-MA in the US."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "sakamoto-days-2",
          "why": "Another Netflix anime season two, arriving a day earlier on January 18, 2027 — an action comedy to set beside this period action in the January slate."
        },
        {
          "slug": "steel-ball-run",
          "why": "For a longer Netflix anime commitment: twelve episodes weekly on Fridays from June 25, 2027, a different seasonal rhythm from this six-episode run."
        },
        {
          "slug": "pride-and-prejudice",
          "why": "The period setting in live-action romance form: a six-episode Netflix limited series, already fully released, matching this season’s compact shape."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When does Blue Eye Samurai season 2 arrive?",
          "a": "It is set for Netflix on January 19, 2027, in six episodes. The rating is 19+ in Korea and TV-MA in the US."
        },
        {
          "q": "Where does season 2 take place?",
          "a": "Mizu sails to London hunting the two men who might be her father, while in Japan Akemi and Taigen learn to survive Edo Castle under a new Shogun and Ringo searches for purpose."
        },
        {
          "q": "Is a third season planned?",
          "a": "Yes. This season has six episodes, and a third and final season is set for 2028. Amber Noizumi and Michael Green are the creators and writers."
        }
      ]
    }
  },
  "sakamoto-days-2": {
    "ko": {
      "deepTitle": "에디터 노트 · 이 시즌을 보는 세 가지 눈",
      "points": [
        {
          "h": "편의점 아저씨가 암살자 양성 기관에 잠입한다",
          "t": "전설의 킬러를 그만두고 편의점을 운영하는 사카모토 타로가 이번 시즌에는 신과 함께 일본 암살자 양성 기관 JCC에 잠입합니다. 목적은 ‘X(슬러)’에 대한 정보를 캐내는 것으로, 은퇴한 킬러가 킬러를 길러 내는 학교 안으로 들어간다는 설정 자체가 액션과 코미디를 동시에 굴리는 장치입니다. 학교라는 공간에서 사카모토의 정체가 어떻게 유지되는지가 첫 번째 볼거리입니다."
        },
        {
          "h": "교토로 향하는 ORDER와 젊은 시절의 회상",
          "t": "이야기는 한곳에만 머물지 않습니다. ORDER의 나구모·시시바·오사라기는 교토로 향하고, 그와 나란히 젊은 시절 사카모토와 나구모·리온·슬러의 과거가 드러난다고 소개돼 있습니다. JCC 편과 어린 시절 회상이 겹치는 구성이라, 이번 시즌의 재미는 액션의 속도만큼이나 인물 관계의 뿌리가 어디에서 갈라졌는지를 확인하는 데 있습니다."
        },
        {
          "h": "방송과 같은 날, 이후 화는 1주 먼저",
          "t": "공개 방식도 눈여겨볼 만합니다. 2027년 1월 18일 TV 도쿄 방송과 동시에 넷플릭스에서 전 세계 공개되고, 1화는 방송과 같은 날, 이후 화는 방송보다 1주 먼저 올라오는 방식으로 안내돼 있습니다. 연출은 나카지마 다이스케, 제작은 TMS 엔터테인먼트, 각본은 다키시모토 타쿠, 음악은 하야시 유키이며 오프닝은 크리피 너츠가 맡습니다. 한국 등급은 19세 이상, 미국 등급은 TV-MA입니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "blue-eye-samurai-season-2",
          "why": "같은 넷플릭스 애니메이션 라인에서 다음 날 공개되는 시즌 2입니다. 2027년 1월 19일 공개되는 시대극 액션 6부작이라, 1월 일정을 나란히 챙기기 좋습니다."
        },
        {
          "slug": "the-one-piece",
          "why": "넷플릭스 애니메이션 모험물로 결을 넓히고 싶을 때 좋습니다. 2027년 2월 4일 7부작 전편 동시 공개로 안내돼 있어, 주 1회 공개인 이 작품과 다른 호흡을 비교하기 좋습니다."
        },
        {
          "slug": "steel-ball-run",
          "why": "시즌제 넷플릭스 애니메이션을 여름까지 이어 보고 싶을 때 좋습니다. 2027년 6월 25일부터 매주 금요일 공개되는 12화 구성이라, 주간 공개의 리듬이 이어집니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《사카모토 데이즈》 시즌 2는 언제, 어떻게 공개되나요?",
          "a": "2027년 1월 18일 TV 도쿄 방송과 동시에 넷플릭스에서 전 세계 공개됩니다. 1화는 방송과 같은 날 올라오고, 이후 화는 방송보다 1주 먼저 공개되는 방식으로 안내돼 있습니다."
        },
        {
          "q": "시즌 2의 이야기는 무엇인가요?",
          "a": "사카모토와 신이 일본 암살자 양성 기관 JCC에 잠입해 ‘X(슬러)’의 정보를 캐내는 이야기입니다. ORDER의 나구모·시시바·오사라기는 교토로 향하고, 젊은 시절 사카모토와 나구모·리온·슬러의 과거도 드러납니다."
        },
        {
          "q": "제작진과 등급은 어떻게 되나요?",
          "a": "연출은 나카지마 다이스케, 제작은 TMS 엔터테인먼트입니다. 각본은 다키시모토 타쿠, 음악은 하야시 유키, 오프닝은 크리피 너츠가 맡았고, 등급은 한국 19세 이상, 미국 TV-MA입니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into this season",
      "points": [
        {
          "h": "The convenience-store owner infiltrates assassin school",
          "t": "Taro Sakamoto, who retired as a legendary hitman to run a convenience store, goes undercover with Shin inside JCC, Japan’s assassin training school, hunting information on the figure called X, or Slur. A retired killer walking back into the place that trains killers is a premise that runs action and comedy at once, and how Sakamoto keeps his cover inside a school is the first thing to watch."
        },
        {
          "h": "ORDER heads to Kyoto while the past surfaces",
          "t": "The story does not stay in one place. ORDER’s Nagumo, Shishiba and Osaragi head to Kyoto, and alongside that movement the shared past of young Sakamoto, Nagumo, Rion and Slur surfaces. With the JCC arc braided together with flashbacks, the season’s draw is character history as much as fight choreography — where these relationships first split."
        },
        {
          "h": "Same day as broadcast, then a week ahead",
          "t": "The release pattern is worth noting: it launches on Netflix worldwide on January 18, 2027 alongside the TV Tokyo broadcast, with episode 1 the same day and later episodes a week ahead of air. Daisuke Nakajima directs for TMS Entertainment, Taku Kishimoto handles series composition, Yuki Hayashi writes the music and Creepy Nuts return for the opening. It is rated 19+ in Korea and TV-MA in the US."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "blue-eye-samurai-season-2",
          "why": "Another Netflix anime season two arriving the next day, January 19, 2027: six episodes of period action to set beside this action comedy in the January slate."
        },
        {
          "slug": "the-one-piece",
          "why": "A broader Netflix anime adventure, seven episodes arriving all at once on February 4, 2027 — a different release rhythm from this weekly run."
        },
        {
          "slug": "steel-ball-run",
          "why": "To keep the seasonal Netflix anime habit going into summer: twelve episodes weekly on Fridays from June 25, 2027, continuing the weekly rhythm."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "When and how does SAKAMOTO DAYS season 2 release?",
          "a": "It launches on Netflix worldwide on January 18, 2027 alongside the TV Tokyo broadcast. Episode 1 arrives the same day, and later episodes run a week ahead of air."
        },
        {
          "q": "What happens in season 2?",
          "a": "Sakamoto and Shin infiltrate JCC, Japan’s assassin training school, hunting information on X, also called Slur. ORDER’s Nagumo, Shishiba and Osaragi head to Kyoto, and the past of young Sakamoto, Nagumo, Rion and Slur surfaces."
        },
        {
          "q": "Who makes it, and what is the rating?",
          "a": "Daisuke Nakajima directs for TMS Entertainment, with Taku Kishimoto on series composition, Yuki Hayashi on music and Creepy Nuts on the opening. It is rated 19+ in Korea and TV-MA in the US."
        }
      ]
    }
  },
  "pride-and-prejudice": {
    "ko": {
      "deepTitle": "에디터 노트 · 이 작품을 보는 세 가지 눈",
      "points": [
        {
          "h": "독설은 살리고, 감정선은 6부작만큼 늘렸다",
          "t": "이번 각색의 출발점은 제인 오스틴 원작의 문장입니다. 돌리 앨더턴이 각본을 쓰고 유로스 린이 연출한 이 6부작은 원작 대사의 독설을 살리면서, 리미티드 시리즈의 길이에 맞춰 인물의 감정선을 늘린 구성이 먼저 눈에 들어옵니다. 첫 만남부터 서로에게 실례를 남긴 엘리자베스 베넷과 다아시가 오해와 자존심을 쌓은 뒤 상대를 다시 보게 되는 과정을, 서두르지 않고 따라가는 호흡이 이 작품의 중심입니다."
        },
        {
          "h": "올리비아 콜먼의 베넷 부인이 잡는 코미디의 축",
          "t": "다섯 딸을 시집보내려는 베넷 부인을 올리비아 콜먼이 맡아 코미디의 축을 잡고, 그 위에서 엠마 코린의 엘리자베스와 잭 라우든의 다아시가 서늘한 긴장을 만듭니다. 루퍼스 스웰, 프레야 메이버, 제이미 드미트리우, 대릴 맥코맥도 출연진으로 안내돼 있습니다. 소개 문구대로라면 2005년 영화의 낭만보다 원작의 비꼬는 문장 쪽에 가까운 온도를 기대할 수 있습니다."
        },
        {
          "h": "이미 전편 공개, 주말 몰아보기에 맞는 길이",
          "t": "2026년 12월 3일 공개된 리미티드 시리즈 6부작으로, 이미 전편이 공개돼 있어 주말에 몰아보기 좋은 구성입니다. 공식 예고편은 공개 한 달 만에 조회 330만 회를 넘겼다고 소개돼, 원작을 아는 관객의 관심이 먼저 움직인 작품이기도 합니다. 원작을 읽었다면 어느 대사가 살아남았는지 비교하며 보는 재미가 있고, 등급은 한국 12세 이상, 미국 TV-PG입니다."
        }
      ],
      "alsoTitle": "함께 보기 좋은 추천작 3선",
      "also": [
        {
          "slug": "blue-eye-samurai-season-2",
          "why": "시대극이라는 결을 애니메이션 액션으로 바꿔 보고 싶을 때 좋습니다. 넷플릭스 6부작으로 2027년 1월 19일 공개 예정이라, 짧은 시즌 구성끼리 나란히 보기 좋습니다."
        },
        {
          "slug": "narnia-magicians-nephew",
          "why": "문학 원작을 새 각색으로 만나는 작품이라는 공통점이 있습니다. 그레타 거윅이 각본과 연출을 맡아 2027년 2월 12일 극장 개봉으로 안내된 판타지·모험 장편입니다."
        },
        {
          "slug": "ray-gunn",
          "why": "시대극과 다른 결의 넷플릭스 애니메이션 영화입니다. 1시간 59분 분량의 SF 누아르로 안내돼 있어, 6부작을 마친 뒤 한 편으로 가볍게 이어 보기 좋습니다."
        }
      ],
      "faqTitle": "궁금한 점",
      "faq": [
        {
          "q": "《오만과 편견》은 총 몇 부작이고 언제 공개됐나요?",
          "a": "리미티드 시리즈 6부작으로, 2026년 12월 3일 넷플릭스에 공개됐습니다. 이미 전편이 공개돼 있어 기다리지 않고 끝까지 볼 수 있습니다."
        },
        {
          "q": "누가 만들고 누가 출연하나요?",
          "a": "돌리 앨더턴이 각본을 쓰고 유로스 린이 연출했습니다. 엠마 코린이 엘리자베스, 잭 라우든이 다아시, 올리비아 콜먼이 베넷 부인을 맡았고 루퍼스 스웰, 프레야 메이버 등이 출연합니다."
        },
        {
          "q": "등급은 어떻게 되나요?",
          "a": "한국 등급은 12세 이상 관람가, 미국 등급은 TV-PG입니다. 장르는 시대극·로맨스로 표기돼 있으며, 제인 오스틴 원작을 6부작으로 옮긴 새 각색입니다."
        }
      ]
    },
    "en": {
      "deepTitle": "Editor’s notes — three ways into this series",
      "points": [
        {
          "h": "The barbs survive; the feelings get six episodes",
          "t": "This adaptation starts from Jane Austen’s sentences. Dolly Alderton wrote it and Euros Lyn directed, and the six-episode shape keeps the novel’s barbs while giving the emotional turn room to unfold instead of compressing it. Elizabeth Bennet and Mr Darcy begin by insulting each other in public; the series follows the slow work of seeing each other again through the misunderstanding and pride that pile up between them."
        },
        {
          "h": "Olivia Colman’s Mrs Bennet carries the comedy",
          "t": "Olivia Colman plays Mrs Bennet, determined to marry off five daughters, and carries the comedy, while Emma Corrin’s Elizabeth and Jack Lowden’s Darcy play the leads with a cooler tension above it. Rufus Sewell, Freya Mavor, Jamie Demetriou and Daryl McCormack are also credited. By the billing, expect a temperature closer to Austen’s irony than to the romance of the 2005 film."
        },
        {
          "h": "All six episodes are already up",
          "t": "Released on December 3, 2026 as a six-episode limited series, it is already fully available, which makes it a clean weekend binge. The official trailer passed 3.3 million views within a month, a sign that readers of the novel moved first. If you know the book, part of the pleasure is watching which lines survived; the rating is 12+ in Korea and TV-PG in the US."
        }
      ],
      "alsoTitle": "Three to watch alongside it",
      "also": [
        {
          "slug": "blue-eye-samurai-season-2",
          "why": "The period setting turned into animated action: six Netflix episodes arriving January 19, 2027, matching this series’ compact season shape."
        },
        {
          "slug": "narnia-magicians-nephew",
          "why": "Another literary source in a new adaptation: Greta Gerwig writes and directs this fantasy adventure, set for theatres on February 12, 2027."
        },
        {
          "slug": "ray-gunn",
          "why": "A change of register in a Netflix animated film, a 1-hour-59-minute sci-fi noir — an easy single-sitting follow-on after six episodes."
        }
      ],
      "faqTitle": "Questions",
      "faq": [
        {
          "q": "How many episodes does Pride and Prejudice have, and when did it arrive?",
          "a": "It is a six-episode limited series that arrived on Netflix on December 3, 2026. All episodes are already available, so it can be watched through without waiting."
        },
        {
          "q": "Who made it and who stars?",
          "a": "Dolly Alderton wrote it and Euros Lyn directed. Emma Corrin plays Elizabeth, Jack Lowden plays Darcy and Olivia Colman plays Mrs Bennet, with Rufus Sewell and Freya Mavor among the cast."
        },
        {
          "q": "What is the rating?",
          "a": "It is rated 12+ in Korea and TV-PG in the US, listed as period romance — a new six-part adaptation of Jane Austen’s novel."
        }
      ]
    }
  },
};
