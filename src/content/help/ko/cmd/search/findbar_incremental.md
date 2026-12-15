# 증분 검색 (찾기 도구 모음) 명령
## 요약

찾기 도구 모음에서 증분 찾기 버튼을 설정/해제 합니다.

## 설명

찾기 도구 모음의 증분 검색 버튼을 켜거나 끕니다. 증분 검색이 활성화되어 있으면 EmEditor는 사용자가 입력하는 동안 검색하고 결과를 강조 표시합니다.

이 명령은 찾기 도구 모음이 표시되어 있을 때만 작동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **검색** \> **찾기 도구 모음** \> **증분 검색**
- 도구 모음: ![증분 검색](../../images/find_incremental.webp) (찾기 도구 모음)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FINDBAR_INCREMENTAL (4571)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4571);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4571
```
