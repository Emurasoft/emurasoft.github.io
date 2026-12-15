# CSV에 포함된 개행 문자 제거 명령
## 요약

CSV 문서에 포함된 개행 문자를 제거합니다.

## 설명

CSV 문서에 포함된 개행 문자를 제거합니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 그룹 내 모든 문서에서 명령이 실행됩니다. Shift 키를 누르고 있는 동안 메뉴의 명령 이름 뒤에 "(그룹 내 모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **고급** \> **포함된 새로운 줄 제거**
- [모든 명령](../tools/all_commands): **CSV** \> **고급** \> **포함된 새로운 줄 제거**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_REMOVE_EMBEDDED_NL (3922)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3922);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3922
```
