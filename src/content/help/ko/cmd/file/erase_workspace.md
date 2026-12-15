# 기본 작업 영역 삭제 명령

## 요약

기본 작업 영역을 삭제합니다.

## 설명

이 명령은 [**기본 작업 영역 저장** 명령](save_workspace)으로 이전에 저장한 상태를 지웁니다. 지우기 전에 "현재 작업 영역을 지우시겠습니까?"라는 메시지가 나타납니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **파일** \> **작업 영역** \> **기본 작업 영역 삭제**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_ERASE_WORKSPACE (4450)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4450);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4450
```
