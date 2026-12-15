# 모든 실행 취소/다시 실행 기록 지우기 명령

## 요약

모든 실행 취소/다시 실행 기록을 지웁니다.

## 설명

실행 취소 및 다시 실행 기록을 모두 지웁니다. 기록을 지우기 전에 확인 메시지가 표시됩니다. 실행 취소 또는 다시 실행 기록이 없으면 이 명령을 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **실행 취소** \> **모든 실행 취소/다시 실행 기록 지우기**
- 도구 모음: ![실행 취소 화살표](../../images/editundo.webp) (화살표 부분) / ![다시 실행 화살표](../../images/editredo.webp) (화살표 부분)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_CLEAR_UNDO_REDO_HISTORY (4063)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4063);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4063
```
