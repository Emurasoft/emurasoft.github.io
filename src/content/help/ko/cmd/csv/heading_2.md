# 열 머리글 2 명령

## 요약

처음 두 줄을 머리글로 고정합니다.

## 설명

처음 두 줄을 열 머리글로 고정하여 스크롤되지 않게 합니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 그룹 내 모든 문서에서 명령이 실행됩니다. Shift 키를 누르고 있는 동안 메뉴의 명령 이름 뒤에 "(그룹 내 모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **머리글 (틀 고정)** \> **열 머리글 2**
- [모든 명령](../tools/all_commands): **CSV** \> **머리글 (틀 고정)** \> **열 머리글 2**
- 도구 모음: ![제목 팝업](../../images/heading.webp) \+ **열 머리글 2**
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_HEADING_2 (3895)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3895);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3895
```
