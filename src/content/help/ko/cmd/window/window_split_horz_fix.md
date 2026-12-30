# 가로 분할 후 위치 고정 명령

## 요약

현재 창을 가로로 분할하고 위치를 고정합니다.

## 설명

이 명령은 현재 창을 가로로 두 개의 창으로 분할하고, 분할 위치를
즉시 창 가운데에 고정합니다.

## 실행하는 방법

- 기본 메뉴: **창** \> **가로 분할**
- [모든 명령](../tools/all_commands): **창** \> **분할** \> **가로 분할 후 위치 고정**
- 도구 모음: ![가로 분할 후 위치 고정](../../images/windowsplithorzfix.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_WINDOW_SPLIT_HORZ_FIX (4335)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4335);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4335
```
