# 가로 분할 설정/해제 명령

## 요약

가로 창 분할을 설정/해제합니다.

## 설명

현재 창이 분할되어 있지 않으면 이 명령은
현재 창을 가로로 분할하고 분할 위치를
즉시 창 가운데에 고정합니다. 현재 창이 세로로만 분할되어 있으면 이 명령은 창 가운데에 가로 분할을 추가하여 네 개의 창으로 만듭니다. 현재 창이 이미
가로로 분할되어 있으면 이 명령은 현재 창에서
가로 분할을 제거하고 세로 분할은 유지합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **창** \> **분할** \> **가로 분할 설정/해제**
- 도구 모음: ![가로 분할 설정/해제](../../images/windowsplithorzfix.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL + -
- 기본 바로 가기 키 (Mac): ⌥⌘-

## 플러그인 명령 ID

```
EEID_WINDOW_SPLIT_HORZ_TOGGLE (4385)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4385);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4385
```
