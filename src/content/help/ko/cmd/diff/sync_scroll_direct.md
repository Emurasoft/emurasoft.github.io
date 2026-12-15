# 스크롤링 동기화 명령

## 요약

지정된 옵션 없이 가장 최근 본 두개의 문서 스크롤링을 동기화합니다.

## 설명

옵션을 지정하지 않고 가장 최근에 본 두 문서의 스크롤링을 동기화합니다. 빠른 보기 모드의 문서도 동기화하여 스크롤할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **비교** \> **스크롤링 직접 동기화**
- [모든 명령](../tools/all_commands): **비교** \> **직접 스크롤링 동기화**
- 도구 모음: ![스크롤링 동기화](../../images/sync24x16.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_SYNC_SCROLL_DIRECT (4495)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4495);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4495
```
