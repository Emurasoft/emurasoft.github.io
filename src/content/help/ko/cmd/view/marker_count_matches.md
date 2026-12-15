# 마커 일치 개수 카운트 명령

## 요약

현재 문서에서 모든 마커의 일치 항목 수를 셉니다.

## 설명

현재 문서에서 모든 마커의 일치 항목 수를 셉니다. 일치 항목 수는 마커 도구 모음에 표시됩니다. 마커가 정의되어 있지 않거나 문서가 5,242,880줄 이상이면 이 명령을 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **보기** \> **마커** \> **일치 개수 카운트**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_MARKER_COUNT_MATCHES (4042)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4042);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4042
```
