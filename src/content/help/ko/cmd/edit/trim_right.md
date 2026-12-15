# 줄의 끝에서 여분 공백 제거 명령

## 요약

현재 문서 내의 모든 줄의 끝에서 여분의 공백을 제거합니다.

## 설명

현재 문서의 모든 줄에서 공백이 아닌 마지막 문자와 개행 문자 사이에 있는 공백 문자를 삭제합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **삭제** \> **줄 마지막에 공백 삭제**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_TRIM_RIGHT (4278)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4278);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4278
```
