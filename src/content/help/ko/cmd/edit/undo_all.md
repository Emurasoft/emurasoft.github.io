# 모두 실행 취소 명령

## 요약

이전의 작업을 모두 취소합니다.

## 설명

이전의 모든 작업을 실행 취소합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **실행 취소** \> **모두 실행 취소**
- 도구 모음: ![실행 취소 화살표](../../images/editundo.webp) (화살표 부분)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_UNDO_ALL (3980)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3980);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3980
```
