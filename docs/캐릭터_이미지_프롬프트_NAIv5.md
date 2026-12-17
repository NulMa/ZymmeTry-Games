# 여자친구 캐릭터 이미지 프롬프트 (NovelAI V5)

같은 캐릭터가 **의상만 바꿔 입고** 5가지 포즈를 하는 그림을 뽑기 위한 프롬프트 모음입니다.
의상: 산타복 · 루돌프 동물잠옷 · 겨울 Y2K · 겨울 페미닌 · 겨울 미니멀/모던 (5벌 × 5포즈 = 25장)

---

## 1. 기준 비율 (포징 예시 5장을 픽셀로 잰 값)

포징 예시 원본 5장은 모두 **832×1216 픽셀**이고, 다섯 장 모두 같은 배율로 서 있습니다. 아래는 그 평균값입니다.
새로 뽑은 그림이 이 값에서 크게 벗어나면 "체형이 바뀐 것"으로 보고 다시 뽑습니다.

| 기준점 | 세로 위치 (위에서, px) | 전체 키 대비 | 비고 |
|---|---|---|---|
| 토끼귀 끝 | 약 10 | (키에 안 넣음) | 장식이라 제외 |
| 정수리 (머리카락 맨 위) | 163~176 | 0 | |
| 눈 높이 | 약 298 | 0.13 | 머리 높이의 65% 지점. 눈이 아래쪽에 있는 앳된 얼굴 |
| 턱 | 약 370 | 0.20 | **머리 높이 ≈ 205 px = 키의 1/5 → 5등신** |
| 어깨선 | 약 410 | 0.24 | |
| 허리 (벨트 가운데) | 517~539 | 0.35 | |
| 치마 끝 | 약 725 | 0.54 | |
| 무릎 | 약 890 | 0.70 | |
| 부츠 윗단 | 약 935 | 0.74 | |
| 발바닥 | 1197~1201 | 1.00 | **키(정수리~발바닥) ≈ 1030 px** |

가로 폭:

| 부위 | 폭 (px) | 머리 폭 대비 |
|---|---|---|
| 머리 (머리카락 포함) | 약 215 | 1 |
| 어깨 | 약 200 | 0.95 (머리와 거의 같음) |
| 허리 | 약 130 | 0.6 |

한 줄로 정리하면, **5등신이고 머리가 크고 어깨가 좁으며 다리가 키의 약 45%인 앳된 체형**입니다.

---

## 2. 의상이 바뀌어도 체형을 붙잡는 방법

체형이 흔들리는 이유는 두 가지입니다.
- 옷 단어가 체형을 같이 끌고 옵니다. 예를 들어 "Y2K"는 키 크고 마른 모델, "잠옷"은 아기 같은 체형을 끌고 옵니다.
- 부피 큰 옷(잠옷, 패딩, 긴 코트)은 몸선을 가려서, 모델이 몸 크기를 새로 정해 버립니다.

그래서 아래 다섯 가지를 함께 씁니다.

**① 프롬프트를 블록으로 나누고, 고정 블록은 한 글자도 바꾸지 않기**
`[구도 고정] + [캐릭터 외형 고정] + [체형 고정] + [의상] + [포즈]` 순서로 씁니다.
앞의 세 블록은 25장 모두 복사해서 그대로 씁니다. 바꾸는 건 의상과 포즈 블록뿐입니다.

**② 캔버스와 구도를 기준 그림과 똑같이**
- 크기는 832×1216(세로)으로 고정합니다. 기준 그림과 같은 크기라 위의 픽셀 표와 바로 비교할 수 있습니다.
- `full body, standing, straight-on, eye level, white background`로 전신·정면·눈높이·흰 배경을 고정합니다.
- 발끝이 잘리면 비율을 잴 수 없으니, 금지 목록에 `feet out of frame`을 넣습니다.

**③ 정밀 레퍼런스 (Precise Reference) 쓰기**
- 포징 예시 중 한 장(정면에 가까운 3번째 "볼 옆 브이"를 추천)을 레퍼런스 이미지로 넣습니다.
- 정밀 레퍼런스는 V4.5·V5에서만 됩니다.
- 바이브 트랜스퍼와는 같이 쓸 수 없습니다. 둘 중 정밀 레퍼런스를 쓰세요.
- 레퍼런스 세기를 너무 높이면 산타복까지 따라옵니다. 중간쯤에서 시작해서, 의상이 안 바뀌면 낮추고 얼굴·체형이 흔들리면 올립니다.

**④ 체형이 가려지는 옷은 "기준점이 보이게" 고르기**
- 비율을 확인하는 기준점은 정수리, 허리, 무릎, 발목, 발바닥입니다. 옷이 이걸 다 가리면 검수가 안 됩니다.
- 잠옷은 후드를 벗고(머리 모양이 캐릭터의 얼굴 역할을 합니다), 발목이 보이게 합니다.
- 긴 코트·롱스커트는 발목이 보이는 길이까지만 씁니다.
- 굽 높은 신발(Y2K 통굽 부츠 등)은 키를 늘립니다. 검수할 때는 발바닥 대신 **발목 위치**로 비교합니다.

**⑤ 뽑은 뒤 픽셀 검수 기준** (832×1216 기준)

| 항목 | 기준 | 허용 범위 |
|---|---|---|
| 정수리 | 약 165 px | ±20 |
| 발바닥 | 약 1199 px | ±15 (굽 높은 신발은 발목으로 비교) |
| 머리 높이 (정수리~턱) | 약 205 px | ±15 |
| 허리 | 키의 0.35 | ±0.03 |

벗어나면 같은 시드로 다시 뽑거나, 몸은 두고 옷 부분만 인페인트로 다시 그립니다.

- **인페인트:** 옷만 다시 그릴 때는 체형이 가장 잘 유지됩니다. 다만 인페인트에는 레퍼런스 이미지가 적용되지 않아서 프롬프트로만 그려집니다.
- **시드 고정:** 의상 블록만 바꾸면 구도가 비슷하게 유지되는 경향이 있습니다. 보장은 아닙니다.

---

## 3. 고정 블록 (25장 공통, 그대로 복사)

### 3-1. 구도 고정
```
1girl, solo, full body, standing, straight-on, eye level, looking at viewer, centered, white background, simple background,
```

### 3-2. 캐릭터 외형 고정
```
short hair, wavy hair, bob cut, brown hair, swept bangs, brown eyes, round eyes, soft face, light blush,
```

### 3-3. 체형 고정
```
petite, slender, narrow shoulders, small head-to-body ratio of about five heads tall, large head, slim legs,
```
- V5는 태그와 짧은 영어 문장을 섞어 쓸 수 있어서 "약 5등신" 같은 비율을 문장으로 넣었습니다.
- 다만 문장만으로 비율이 정확히 잡히지는 않습니다. 정밀 레퍼런스(②)와 같이 쓰세요.
- 가슴 크기 등이 의상마다 달라지면, 체형 태그 하나를 정해서 이 블록에 추가해 고정합니다.

### 3-4. 금지 목록 (Undesired Content, 공통)
```
chibi, super deformed, tall female, mature female, long torso, muscular, curvy, wide hips, multiple views, cropped legs, feet out of frame, out of frame, close-up, from above, from below, dutch angle, lowres, bad anatomy, bad hands, extra fingers, missing fingers, fused fingers, text, watermark, signature, background objects,
```
- 앞쪽 `chibi, super deformed`는 잠옷 의상에서 아기 체형으로 줄어드는 것을 막습니다.
- `tall female, mature female`은 Y2K·미니멀 의상에서 모델 체형으로 늘어나는 것을 막습니다.

### 3-5. 화풍
- 포징 예시는 3D 렌더 느낌의 애니메이션 화풍입니다. 정밀 레퍼런스가 화풍도 같이 끌어옵니다.
- 레퍼런스 없이 뽑을 때만 `3d, soft lighting, render` 정도를 의상 블록 앞에 붙여 시험해 보세요.
- 품질 태그는 "Add Quality Tags" 설정을 켜 두면 자동으로 붙으니 따로 쓰지 않습니다.

---

## 4. 의상 블록 (5벌)

모든 의상에서 머리 모양이 보여야 같은 캐릭터로 읽힙니다. 모자·후드는 머리를 가리지 않게 씁니다.

### 4-1. 산타복 (포징 예시와 같은 옷)
```
santa costume, red strapless santa dress, fur-trimmed dress, layered frilled skirt, black belt, gold buckle, white pom-poms, detached sleeves, fur-trimmed sleeves, red bunny ears headband, holly hair ornament, black lace-up boots, knee boots,
```

### 4-2. 루돌프 동물잠옷
```
reindeer costume, animal onesie, kigurumi, brown fleece onesie, cream belly panel, hood down, reindeer antlers headband, red pom-pom nose ornament on the hood, oversized sleeves, sleeves past wrists, fluffy fabric, ankles visible, fluffy slippers,
```
- 후드를 쓰면 머리 모양이 가려져서 다른 사람처럼 보이기 쉽습니다. 그래서 `hood down`에 뿔은 머리띠로 했습니다.
- 잠옷은 체형이 가장 많이 흔들리는 옷입니다. 금지 목록의 `chibi`가 꼭 들어가 있는지 확인하세요.

### 4-3. 겨울 Y2K
```
y2k fashion, cropped puffer jacket, metallic silver puffer jacket, pastel pink knit top, pleated mini skirt, leg warmers, white platform boots, fuzzy earmuffs, butterfly hair clip, small shoulder bag, glossy lips,
```
- 통굽 부츠라 키가 커 보입니다. 검수할 때는 발목 위치로 비교하세요.

### 4-4. 겨울 페미닌
```
feminine fashion, cream wool coat, fluffy knit cardigan, white turtleneck, pleated long skirt, ankle-length skirt, black tights, brown ankle boots, beige beret, plaid scarf, hair ribbon,
```
- 치마가 길면 무릎이 안 보입니다. 발목이 보이는 길이(`ankle-length`)로 했습니다.

### 4-5. 겨울 미니멀 / 모던
```
minimalist fashion, modern fashion, long camel coat, open coat, black turtleneck sweater, straight-leg trousers, ankle-length trousers, black ankle boots, small silver earrings, muted colors, monochrome outfit,
```
- "미니멀" 쪽은 모델 체형(키 크고 마른)으로 가기 쉽습니다. 금지 목록의 `tall female`을 확인하세요.

---

## 5. 포즈 블록 (5개)

- 다섯 포즈 모두 한쪽 다리를 뒤로 접어 올린 자세입니다. 그래서 공통으로 `standing on one leg, leg up, bent knee`가 들어갑니다.
- **좌우 방향 주의:** 이미지 모델은 "오른손·왼손"을 자주 틀립니다. 좌우가 뒤집혀 나와도 포즈가 맞으면, 그림을 좌우 반전해서 쓰는 편이 다시 뽑는 것보다 빠릅니다.
- 반전하면 머리 장식 위치도 같이 바뀌니, 장식이 한쪽에만 있는 의상(산타복 호랑가시 장식)은 반전 여부를 통일하세요.

### 5-1. 브이 (윙크 + 한 손 브이)
```
one eye closed, wink, open mouth, smile, v, hand up beside face, v sign next to face, other arm extended down and outward, open palm, leaning slightly, standing on one leg, leg up, bent knee, foot raised behind, playful pose,
```

### 5-2. 손하트 (양손)
```
finger heart, both hands making finger hearts, hands raised beside upper chest, bent elbows, wide open eyes, open mouth, bright smile, body turned slightly to the side, standing on one leg, leg up, bent knee, foot raised behind, dynamic pose,
```
- 한국식 손하트는 엄지와 검지를 엇갈려 만드는 작은 하트입니다. `finger heart`가 그 태그입니다.

### 5-3. 꽃받침 (양손)
```
hands on own cheeks, palms cupping chin, framing face with hands, elbows together in front, looking at viewer, blush, happy smile, leaning forward slightly, standing on one leg, leg up, knee bent at a right angle, foot raised behind, cute pose,
```

### 5-4. 볼하트 (양손)
```
each hand forming half a heart shape beside each cheek, cheek heart, hands at cheek level, fingertips toward face, round eyes, open mouth, big smile, blush, body twisted slightly, standing on one leg, leg up, bent knee, foot raised behind,
```
- 볼하트는 태그가 따로 없어서 영어 문장으로 썼습니다. 손 모양이 안 나오면 같은 시드로 손 부분만 인페인트하세요.

### 5-5. 미소 (활짝 웃으며 팔 벌리기)
```
closed eyes, ^_^, laughing, wide open mouth, excited, one arm raised diagonally up, other arm extended diagonally down, outstretched arms, open hands, spread fingers, dynamic pose, mid-step, standing on one leg, leg up, knee bent high behind,
```
- 실제로 점프하면 발바닥 위치가 떠서 비율 검수가 어려워집니다. 그래서 `jumping`은 넣지 않고 "뛰는 듯한 자세"로 했습니다.

---

## 6. 조립 예시

**프롬프트:**
`[3-1 구도] + [3-2 외형] + [3-3 체형] + [4-x 의상] + [5-x 포즈]`

**금지 목록:**
`[3-4]`

**설정:**
- 크기 832×1216
- 정밀 레퍼런스: 포징 예시 3번째 그림
- 같은 의상 안에서는 시드 고정

예) **루돌프 잠옷 + 손하트**
```
1girl, solo, full body, standing, straight-on, eye level, looking at viewer, centered, white background, simple background,
short hair, wavy hair, bob cut, brown hair, swept bangs, brown eyes, round eyes, soft face, light blush,
petite, slender, narrow shoulders, small head-to-body ratio of about five heads tall, large head, slim legs,
reindeer costume, animal onesie, kigurumi, brown fleece onesie, cream belly panel, hood down, reindeer antlers headband, red pom-pom nose ornament on the hood, oversized sleeves, sleeves past wrists, fluffy fabric, ankles visible, fluffy slippers,
finger heart, both hands making finger hearts, hands raised beside upper chest, bent elbows, wide open eyes, open mouth, bright smile, body turned slightly to the side, standing on one leg, leg up, bent knee, foot raised behind, dynamic pose,
```

### 뽑는 순서 추천
1. **산타복 5포즈 먼저:** 기준 그림과 같은 옷이라 체형이 맞는지 가장 쉽게 확인됩니다. 여기서 레퍼런스 세기와 시드를 정합니다.
2. **나머지 4벌은 의상별로 같은 시드:** 의상마다 같은 시드로 포즈 블록만 바꿔 5장씩 뽑습니다.
3. **픽셀 검수:** 다 뽑은 뒤 위 검수 표로 확인합니다. 자동 측정 스크립트가 필요하면 요청해 주세요. 정수리·발바닥·허리 위치를 자동으로 재서 표로 뽑을 수 있습니다.

### 게임에 넣을 때 맞출 것
지금 게임의 임시 그림과 같은 규칙입니다.
- **크기·배율:** 832×1216, 같은 배율
- **위치:** 발바닥 위치 같게
- **배경:** 흰 배경 또는 투명 배경

이 규칙대로만 오면 배경 지우기와 자르기는 자동으로 됩니다.

---

참고한 자료:
- [정밀 레퍼런스](https://docs.novelai.net/en/image/precisereference)
- [캐릭터 레퍼런스](https://docs.novelai.net/en/image/characterreference)
- [인페인트](https://docs.novelai.net/en/image/inpaint)
- [바이브 트랜스퍼](https://docs.novelai.net/en/image/vibetransfer)
- [품질 태그](https://docs.novelai.net/en/image/qualitytags)
- [같은 캐릭터 만들기 튜토리얼](https://docs.novelai.net/en/image/tutorial-charactercreation)
