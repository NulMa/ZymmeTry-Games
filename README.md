# ZymmeTry 게임즈 웹게임 시리즈

설치 없이 브라우저에서 바로, 짧게 즐기는 웹게임 모음입니다.

**▶ 허브 페이지: https://nulma.github.io/ZymmeTry-Games/**

| # | 게임 | 한 줄 소개 | 상태 |
|---|---|---|---|
| 01 | [삐끗하면 B컷](https://nulma.github.io/bcut-shot/) | 여자친구 인생샷 찍어 주기. 옷과 장소를 고르고 셔터 타이밍 하나로 승부 | 공개 |
| 02 | [지옥철 출근길 뚫기](https://nulma.github.io/hell-subway/) | 앞사람에 맞는 대사를 골라 지나간다. 틀리면 찌그러진다 | 개발 중 (Unity 웹 빌드) |
| 03 | 내가 그리는 불꽃놀이 | 그림을 그리면 그 모양대로 불꽃이 터진다 | 준비 중 |
| 04 | 용돈은 넣어두세요ㅎ | 친척 어른들의 세뱃돈, 사양할수록 커지지만 인내심엔 한계가 있다 | 준비 중 |

## 구성

```
index.html      시리즈 허브 페이지
hub/            허브 썸네일
brand/          ZymmeTry 로고·파비콘 (SVG)
p1-fireworks/   01 불꽃놀이 프로토타입
p2-subway/      02 지옥철 프로토타입
p3-photo/       03 → bcut-shot 저장소로 이전 (리다이렉트만 남음)
p4-money/       04 용돈 프로토타입 (three.js + glTF)
shared/         공용 오디오·보드·픽셀 이펙트 모듈
docs/           기획서, 에셋 조사, 라이선스 목록
```

빌드 과정 없는 정적 사이트이며 GitHub Pages로 배포합니다.

## 만든 사람들

팀 프로젝트입니다. 기획·디자인 시안은 팀원이, 구현은 [NulMa](https://github.com/NulMa)가 맡았습니다.

## 에셋 라이선스

외부 에셋의 출처와 라이선스는 [`docs/에셋_라이선스.md`](docs/에셋_라이선스.md)에 정리되어 있습니다. 3D 모델은 Polyfork(CC BY 4.0), 효과음은 Kenney(CC0) 등을 사용했습니다.
