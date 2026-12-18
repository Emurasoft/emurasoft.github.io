# 개행 문자 제거 명령

## 요약

각 단락에서 선택한 줄 사이의 개행 문자를 제거하여 줄을 합칩니다.

## 설명

선택한 줄 사이의 개행 문자를 제거하여 각 단락의 줄을 한 줄로 합칩니다. 빈 줄은 유지됩니다. [**줄 합치기** 명령](join_lines)과 비슷하지만, 이 명령은 합친 줄 사이에 공백을 삽입하지 않으며 줄 앞의 공백도 제거하지 않습니다.

선택 영역이 없으면 EmEditor가 문서 전체를 선택할지 묻습니다. 이 명령은 CSV 모드, 수직 선택 또는 다중 선택 상태, 필터로 줄이 숨겨져 있는 동안에는 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **개행 문자 제거**
- [모든 명령](../tools/all_commands): **변환** \> **개행 문자 제거**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_DELETE_CR_WRAP (4144)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.Format(eeFormatDeleteNL);
```

### \[VBScript\]

```vbscript
document.selection.Format eeFormatDeleteNL
```
