# 열 머릿글 0 명령

## 요약

틀 고정을 취소합니다.

## 설명

열 제목을 초기화합니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 그룹 내 모든 문서에서 명령이 실행됩니다. Shift 키를 누르고 있는 동안 메뉴의 명령 이름 뒤에 "(그룹 내 모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **머릿글 (틀 고정)** \> **열 머리글 0**
- [모든 명령](../tools/all_commands): **CSV** \> **머릿글 (틀 고정)** \> **열 머리글 0**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_HEADING_RESET (3882)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3882);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3882
```
