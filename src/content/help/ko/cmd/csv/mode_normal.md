# 일반 모드 명령

## 요약

구분된 값 보기 모드를 종료합니다.

## 설명

구분된 값 보기 모드를 해제합니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 그룹 내 모든 문서에서 명령이 실행됩니다. Shift 키를 누르고 있는 동안 메뉴의 명령 이름 뒤에 "(그룹 내 모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **일반 모드**
- [모든 명령](../tools/all_commands): **CSV** \> **일반 모드**
- 도구 모음: ![일반 모드](../../images/default_mode.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_MODE_NORMAL (4472)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4472);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4472
```
