# 레이아웃 명령

## 요약

이 레이아웃을 켜거나 끕니다.

## 설명

이 레이아웃을 전환합니다(여러 항목).

## 실행하는 방법

- 기본 메뉴: **보기** \> **레이아웃** \> **레이아웃**
- [모든 명령](../tools/all_commands): **보기** \> **레이아웃** \> **레이아웃**
- 도구 모음: ![레이아웃](../../images/full_screen.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: F11
- 기본 바로 가기 키 (Mac): ⌃⌘L, F11

## 플러그인 명령 ID

```
From EEID_LAYOUT1 through EEID_LAYOUT1 + 15 (from 22592 through 22592 + 15)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22592 + i);  // i is an integer from 0 through 15
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22592 + i  ' i is an integer from 0 through 15
```
