// 취향 갤러리 데이터 — 학생이 고치는 곳은 이 파일 하나입니다.
// 카드는 7장(4 · 5 · 6 · 7 · 9 · 10 · 11주). week 숫자는 바꾸지 않습니다(서브 페이지 파일 이름과 같습니다).
// author는 한글 이름, authorEn은 영문 이름입니다. 화면 왼쪽 위에 "영문이름 Archive"로 나옵니다.
// name은 한 단어, nameEn은 그 영문입니다(카드 아래 영문 라벨). object는 오브젝트 이름이고 objects 폴더의 hairline-이름.html 중 이름 부분을 쓰면 바뀝니다.
// color는 오브젝트의 선 색입니다. {"hi": "#2f6fd6", "edge": "#7a9ccf"}처럼 # 색 코드로 씁니다(hi 강조선 · edge 윤곽선 · mid 기본선 · lo 흐린선 · stroke 선 굵기 0.5~2.5). 비워 두면 기본 색입니다.
// 메모(note)에는 위의 내용 · 의도 · 기준에 없는 새 사실을 한 가지 적습니다(물건 이름, 곡 하나, 고르다 뺀 것 등). 같은 말을 다시 쓰면 글이 비어 보입니다.
// archive는 서브 페이지에 보관하는 그 주의 작업입니다. itemsLabel(모은 것의 이름) · items(모은 것: title 제목 · meta 곁글 · text 한 줄 · src 이미지) · open(열어 볼 페이지: label · href). 서브 페이지에는 items가 사진 한 장 + 제목 · 설명으로 넘어가는 화면으로 나옵니다. 이미지는 images 폴더에, 열어 볼 페이지는 작품 폴더에 복사해 두고 그 경로를 씁니다.
// embed(선택)는 열어 볼 페이지를 서브 페이지 화면 안에 그대로 넣는 값입니다: "embed": {"src": "works/w10/record/index.html", "title": "10주 내 음악 페이지"}. 내 페이지가 화면 안에서 어색하면 embed를 지우고 open만 씁니다.
// 쉼표 · 따옴표 · 괄호가 하나라도 빠지면 화면이 비고 빨간 문구가 나옵니다. 그럴 땐 data_첫판.js와 비교하세요.
window.GALLERY = {
  "author": "황예슬",
  "authorEn": "HwangYeSeul",
  "definition": "저는 감각으로 먼저 끌린 것을,\n절제된 모양으로 끝까지 다듬는 디자이너입니다.",
  "cards": [
    {
      "week": 4,
      "name": "반짝임",
      "nameEn": "Glint",
      "object": "sunset-cloud",
      "color": {},
      "what": "노을 구름 · 손 · 횡단보도, 시선 묶음 셋을 사진 4장씩 모았다.",
      "why": "하루가 끝나 갈 때 하늘이 가장 빛나 보여서, 빛나듯 솟는 노을 구름으로 그렸다.",
      "line": "나는 일상에서, 빛을 받아 반짝이는 순간을 고른다.",
      "note": "",
      "archive": {
        "itemsLabel": "사진 묶음",
        "items": [
          {
            "title": "노을 구름",
            "meta": "하늘 · 해 질 무렵 창밖",
            "text": "해 질 무렵, 창밖 하늘이 분홍과 주황으로 물드는 걸 본다.",
            "src": "images/w04_01.jpg"
          },
          {
            "title": "손",
            "meta": "손바닥에 고인 물방울이 반짝인다",
            "text": "아주 작은 것도 빛을 받으면 눈길이 간다.",
            "src": "images/w04_02.jpg"
          },
          {
            "title": "횡단보도를 건너는 사람들",
            "meta": "길 · 바쁜 사회",
            "text": "저마다 가야 할 곳을 향해 걷는 것 같아서.",
            "src": "images/w04_03.jpg"
          }
        ],
        "open": [
          {
            "label": "취향 아카이브 사이트 열기",
            "href": "https://hysa4826-taste-archive.netlify.app"
          }
        ]
      }
    },
    {
      "week": 5,
      "name": "노력",
      "nameEn": "Effort",
      "object": "hand-mic",
      "color": {},
      "what": "좋아하는 한 사람 명재현을 기회 · 노력 · 꿈 세 이유로 소개하는 페이지를 만들었다.",
      "why": "연습생 때부터 고수한 핸드마이크가 끝까지 포기하지 않는 노력을 보여 줘서.",
      "line": "끝까지 포기하지 않고 나아가는 사람에게 끌린다.",
      "note": "",
      "archive": {
        "itemsLabel": "고른 이유",
        "items": [
          {
            "title": "기회",
            "meta": "BOYNEXTDOOR 명재현 · 이유 1",
            "text": "MC석이든 무대든 예능이든, 오는 기회는 놓치지 않고 달려간다.",
            "src": "images/w05_01.jpg"
          },
          {
            "title": "노력",
            "meta": "BOYNEXTDOOR 명재현 · 이유 2",
            "text": "기회와 꿈을 위해, 팬이 원하는 것까지 들어주려 계속 노력한다.",
            "src": "images/w05_02.jpg"
          },
          {
            "title": "꿈",
            "meta": "BOYNEXTDOOR 명재현 · 이유 3",
            "text": "자기만의 기개로 대선배들에게 예쁨받고, 팬들과 함께 노는 무대를 만든다.",
            "src": "images/w05_03.jpg"
          }
        ],
        "open": [
          {
            "label": "취향 아카이브 사이트 열기",
            "href": "https://hysa4826-taste-archive.netlify.app"
          }
        ]
      }
    },
    {
      "week": 6,
      "name": "머묾",
      "nameEn": "Linger",
      "object": "stationery-shelf",
      "color": {},
      "what": "양식집 · 파피어프로스트 · 경포해변, 머물고 싶은 공간 셋을 아카이브했다.",
      "why": "새로 들어온 문구를 천천히 구경하는 곳이라, 한 칸씩 앞으로 나오는 진열대로 그렸다.",
      "line": "나는 분위기든, 물건이든, 풍경이든 마음이 채워지는 곳을 고른다.",
      "note": "",
      "archive": {
        "itemsLabel": "머문 공간",
        "items": [
          {
            "title": "좋아하는 분위기",
            "meta": "양식집",
            "text": "좋은 곳에서 맛있는 걸 먹으며 같이 나누고 싶어서.",
            "src": "images/w06_01.jpg"
          },
          {
            "title": "문구덕후 성지",
            "meta": "파피어프로스트",
            "text": "차분하고 모던한 감성에 맞게 들어온 문구마저도 취향이라서.",
            "src": "images/w06_02.jpg"
          },
          {
            "title": "시원해지는 곳",
            "meta": "강릉 경포해변",
            "text": "맑고 푸른 바다를 보고 뻥 뚫린 곳에 있으면 시원하고 가벼워져서.",
            "src": "images/w06_03.jpg"
          }
        ],
        "open": [
          {
            "label": "취향 아카이브 사이트 열기",
            "href": "https://hysa4826-taste-archive.netlify.app"
          }
        ]
      }
    },
    {
      "week": 7,
      "name": "손 닿는",
      "nameEn": "Within Reach",
      "object": "house-lamp",
      "color": {},
      "what": "매일 손이 가는 물건 넷을 찍어 아카이브에 넣고 처음으로 배포했다.",
      "why": "잠이 안 오는 밤에 켜 두는 무드등이 모양부터 좋은 물건이라서.",
      "line": "모양·속지·향처럼 감각으로 먼저 좋은 것을 고른다.",
      "note": "",
      "archive": {
        "itemsLabel": "매일 고르는 물건",
        "items": [
          {
            "title": "무드등",
            "meta": "잠이 안 오는 밤에 켜둔다",
            "text": "집 모양이 이뻐서.",
            "src": "images/w07_01.jpg"
          },
          {
            "title": "작업 다이어리",
            "meta": "개인 작업 일정이나 학교 일정을 적는다",
            "text": "속지가 깔끔해서.",
            "src": "images/w07_02.jpg"
          },
          {
            "title": "핸드크림",
            "meta": "손이 건조할 때마다 바른다",
            "text": "좋아하는 향이라서.",
            "src": "images/w07_03.jpg"
          },
          {
            "title": "맥북",
            "meta": "개인 작업이나 과제, 여가생활할 때 쓴다",
            "text": "작업도 쉬는 것도 이거 하나로 해서.",
            "src": "images/w07_04.jpg"
          }
        ],
        "open": [
          {
            "label": "배포한 아카이브 열기",
            "href": "https://hysa4826-taste-archive.netlify.app"
          }
        ]
      }
    },
    {
      "week": 9,
      "name": "미정",
      "nameEn": "Undecided",
      "object": "bookshelf",
      "color": {},
      "what": "미정",
      "why": "미정",
      "line": "미정",
      "note": "",
      "archive": {
        "itemsLabel": "",
        "items": [],
        "open": []
      }
    },
    {
      "week": 10,
      "name": "한 구절",
      "nameEn": "A Line",
      "object": "fish-school",
      "color": {},
      "what": "요즘 듣는 다섯 곡을 골라 이유를 쓰고 레코드 페이지로 만들었다.",
      "why": "Aqua Man의 '물고기들이 하악 하악 나도 그 중 하나', 그 라임이 좋아서.",
      "line": "곡 전체보다 인트로나 가사 한 구절에 끌린다.",
      "note": "",
      "archive": {
        "itemsLabel": "작업할 때 듣는 곡",
        "items": [
          {
            "title": "We (OUI)",
            "meta": "jeebanoff (Feat. sogumm)",
            "text": "최근 친구에게 추천받고 나서 요즘 꼭 챙겨 듣습니다. 분위기와 멜로디가 새로운 취향이 되어서 다섯 곡에 넣었습니다."
          },
          {
            "title": "Yes or No",
            "meta": "GroovyRoom (Feat. 허윤진 of LE SSERAFIM, Crush)",
            "text": "음원이 나왔을 때 처음 듣고, 요즘은 앞 곡과 이어서 듣습니다. 여자 파트 멜로디와 분위기가 좋아서 최근 가장 많이 들었습니다."
          },
          {
            "title": "21",
            "meta": "DEAN",
            "text": "그냥 시간을 보낼 때 듣는 곡이고, 인트로 부분을 가장 좋아합니다. 다른 곡들과 분위기가 비슷해서 이 목록에 함께 넣었습니다."
          },
          {
            "title": "Summer",
            "meta": "Paul Blanco (Feat. BE′O)",
            "text": "몇 년 전에 들었던 곡인데, 생각이 나서 다시 듣고 있습니다. '새 삶을 만들어 가지마' 부분 멜로디가 좋고, 다른 곡들과 분위기도 비슷합니다."
          },
          {
            "title": "Aqua Man",
            "meta": "Beenzino",
            "text": "'물고기들이 하악 하악 나도 그 중 하나'에서 하악과 하나의 라임이 좋습니다. 제 기준으로는 다섯 곡을 마무리하는 느낌이라서 마지막에 넣었습니다."
          }
        ],
        "open": [
          {
            "label": "레코드 페이지 열기",
            "href": "works/w10/record/index.html"
          }
        ],
        "embed": {
          "src": "works/w10/record/index.html",
          "title": "10주 내 음악 페이지"
        }
      }
    },
    {
      "week": 11,
      "name": "한 컷",
      "nameEn": "One Frame",
      "object": "palette-fan",
      "color": {},
      "what": "영화 다섯 편에서 장면 한 컷씩 배색을 뽑아 카드와 극장 페이지로 만들었다.",
      "why": "장면 한 컷에서 뽑은 색만으로도 그 영화가 떠올라서.",
      "line": "3%도 안 되는 작은 색 하나가 장면을 말한다.",
      "note": "",
      "archive": {
        "itemsLabel": "영화 장면",
        "items": [
          {
            "title": "어메이징 스파이더맨 2",
            "meta": "마크 웹 · 2014",
            "text": "가장 영화다운 색 #DDE9EB 하얀 거미줄. 짙은 어둠 속에서 혼자 빛난다.",
            "src": "images/w11_01.jpg"
          },
          {
            "title": "라라랜드",
            "meta": "데이미언 셔젤 · 2016",
            "text": "가장 영화다운 색 #D0A512 노란 원피스. 3%도 안 되지만 가장 먼저 눈에 들어온다.",
            "src": "images/w11_02.jpg"
          },
          {
            "title": "위대한 쇼맨",
            "meta": "마이클 그레이시 · 2017",
            "text": "가장 영화다운 색 #AC3E27 붉은 원형 무대.",
            "src": "images/w11_03.jpg"
          },
          {
            "title": "크루엘라",
            "meta": "크레이그 길레스피 · 2021",
            "text": "가장 영화다운 색 #691A13 새빨간 드레스. 흑백 무도회의 유일한 빨강.",
            "src": "images/w11_04.jpg"
          },
          {
            "title": "위키드",
            "meta": "존 추 · 2024",
            "text": "가장 영화다운 색 #859654 엘파바의 초록 피부. 0.4%의 초록이 하늘로 날아오른다.",
            "src": "images/w11_05.jpg"
          }
        ],
        "open": [
          {
            "label": "극장 페이지 열기",
            "href": "works/w11/theater/index.html"
          }
        ]
      }
    }
  ]
};
