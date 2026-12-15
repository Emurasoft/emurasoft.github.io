# 열 삭제 명령

## 요약

선택한 열 또는 현재 열을 삭제합니다.

## 설명

선택한 열 또는 현재 열을 삭제합니다. 이 명령은 CSV 모드 또는 이진 (16진수 보기)에서만 사용할 수 있으며, 문서가 읽기 전용이거나 좁히기가 설정되어 있으면 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **삭제** \> **열 삭제**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_DELETE_COLUMN (3962)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3962);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3962
```
