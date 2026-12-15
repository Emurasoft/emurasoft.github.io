# 하단 가장자리 확장 (셀 선택 모드에서만) 명령

## 요약

현재 데이터 영역의 아래쪽 가장자리까지 선택 영역을 확장합니다.

## 설명

현재 데이터 영역의 아래쪽 가장자리까지 선택 영역을 확장합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **CSV** \> **셀 선택 모드에서만** \> **하단 가장자리 확장**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+SHIFT+DOWN ARROW (Cell Selection Mode Only)
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_SHIFT_BOTTOM_EDGE (4024)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4024);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4024
```
