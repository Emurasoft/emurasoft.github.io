# 왼쪽 줄 삭제 명령

## 요약

현재 줄에서 커서 왼쪽의 텍스트를 삭제합니다.

## 설명

커서 위치에서 논리 줄의 시작 부분까지 텍스트를 삭제합니다. 텍스트가 선택되어 있으면 이 명령은 선택 영역의 시작이 있는 논리 줄의 시작 부분부터 선택 영역의 끝까지 텍스트를 삭제합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **삭제** \> **왼쪽 줄 삭제**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_DELETE_LEFT_LINE (4302)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4302);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4302
```
