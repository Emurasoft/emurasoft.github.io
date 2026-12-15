# 모든 마커 삭제 명령

## 요약

모든 마커를 지웁니다.

## 설명

모든 마커를 삭제합니다. 마커를 삭제하기 전에 확인 메시지가 표시됩니다. 마커가 정의되어 있지 않으면 이 명령을 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **보기** \> **마커** \> **모두 삭제**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_MARKER_DELETE_ALL (4587)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4587);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4587
```
