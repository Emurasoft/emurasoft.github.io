# 개행 문자를 CR+LF로 저장 명령

## 요약

개행 문자를 CR+LF로 저장합니다.

## 설명

이 명령은 모든 개행 문자를 CR+LF(Windows)로 변환한 후 문서를 저장합니다. 문서가 제목 없음이면 **다른 이름으로 저장** 대화 상자가 나타나며, 여기에서 저장할 파일 이름을 입력할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **파일** \> **저장** \> **다른 개행 문자로 저장** \> **CR+LF로 저장**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_SAVE_AS_CRLF (4105)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4105);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4105
```
