# 세로 분할 설정/해제 명령

## 요약

세로 창 분할을 설정/해제합니다.

## 설명

현재 창이 가로로 분할되어 있거나 분할되어 있지 않으면 이 명령은
현재 창을 세로로 분할하고 분할 위치를
즉시 창 가운데에 고정합니다. 현재 창이 이미
세로로 분할되어 있으면 이 명령은 현재 창에서
세로 분할을 제거합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **창** \> **분할** \> **세로 분할 설정/해제**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_WINDOW_SPLIT_VERT_TOGGLE (4386)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4386);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4386
```
