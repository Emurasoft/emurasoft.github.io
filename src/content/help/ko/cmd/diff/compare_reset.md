# 일반 모드로 초기화 명령

## 요약

비교 또는 스크롤 동기화 모드를 초기화하고 비교 결과를 지웁니다.

## 설명

비교 또는 스크롤 동기화 모드를 초기화하고 비교 결과를 지웁니다. (파일들이 탭 모드로 복귀합니다.)

## 실행하는 방법

- 기본 메뉴: **비교** \> **일반 모드로 초기화**
- [모든 명령](../tools/all_commands): **비교** \> **일반 모드로 초기화**
- 도구 모음: ![초기화 버튼](../../images/reset24x16.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_COMPARE_RESET (4497)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4497);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4497
```
