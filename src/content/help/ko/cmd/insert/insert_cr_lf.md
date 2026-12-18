# CR+LF 삽입 명령
## 요약

커서 위치에 캐리지 리턴과 라인 피드(CR+LF)를 삽입합니다.

## 설명

현재 커서 위치에 캐리지 리턴(CR)과 라인 피드(LF)를 삽입합니다. EmEditor는 개행 문자로 CR과 LF가 섞여 있는 파일을 편집할 수 있습니다. ENTER 키를 누르면 현재 줄에서 사용하는 것과 같은 개행 문자(CR만, LF만 또는 CR+LF)가 삽입됩니다. 이 명령은 현재 줄에서 어떤 개행 문자를 사용하든 항상 CR+LF를 삽입합니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **CR 및 LF**
- [모든 명령](../tools/all_commands): **삽입** \> **CR 및 LF**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_INSERT_CR_LF (4274)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4274);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4274
```
