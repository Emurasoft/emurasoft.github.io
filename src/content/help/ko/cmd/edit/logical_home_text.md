# 논리 홈 또는 텍스트 시작점 명령

## 요약

커서를 현재 논리 줄의 시작 또는 텍스트 시작점으로 이동합니다.

## 설명

커서를 현재 논리 줄의 시작 또는 현재 줄에서 공백이 아닌 첫 번째 문자로 이동합니다. 커서가 공백이 아닌 첫 번째 문자에 있으면 이 명령은 커서를 논리 줄의 시작으로 이동합니다. 그렇지 않으면 이 명령은 커서를 그 줄에서 공백이 아닌 첫 번째 문자로 이동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **가로로 커서 이동** \> **논리 홈 또는 텍스트 시작점**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_LOGICAL_HOME_TEXT (4333)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.StartOfLine(false,eeLineLogical | eeLineHomeText);
```

### \[VBScript\]

```vbscript
document.selection.StartOfLine false,eeLineLogical Or eeLineHomeText
```
