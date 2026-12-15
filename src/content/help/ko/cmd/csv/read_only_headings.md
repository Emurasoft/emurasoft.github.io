# 열 머리글 내에서만 읽기 전용 명령

## 요약

열 제목을 읽기 전용으로 하는 옵션을 켜거나 끕니다.

## 설명

열 제목을 읽기 전용으로 만드는 옵션을 켜거나 끕니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **머리글 (틀 고정)** \> **열 머리글 읽기 전용**
- [모든 명령](../tools/all_commands): **CSV** \> **머리글 (틀 고정)** \> **머리글에서 읽기 전용**
- 도구 모음: ![제목 팝업](../../images/heading.webp) \+ **열 머리글 읽기 전용**
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_READ_ONLY_HEADINGS (3900)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3900);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3900
```
