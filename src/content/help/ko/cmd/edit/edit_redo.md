# 다시 실행 명령

## 요약

마지막 취소한 작업을 다시 실행합니다.

## 설명

[**실행 취소** 명령](edit_undo) 으로 취소된 마지막 작업을 다시 실행합니다.
이 명령을 반복하면, 여러 연속된 작업을 다시 실행 할수 있습니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **다시 실행**
- [모든 명령](../tools/all_commands): **편집** \> **다시 실행**
- 도구 모음: ![다시 실행 버튼](../../images/editredo.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+Y

## 플러그인 명령 ID

```
EEID_EDIT_REDO (4125)
```

## 매크로

### \[JavaScript\]

```javascript
document.Redo();
```

### \[VBScript\]

```vbscript
document.Redo
```
