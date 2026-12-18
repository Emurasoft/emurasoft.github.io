# 줄 합치기 명령

## 요약

각 단락에서 선택한 줄을 한 줄로 합치고, 합친 줄 사이에 공백을 넣습니다.

## 설명

선택한 각 단락의 줄을 한 줄로 합칩니다. 합쳐지는 각 줄 앞의 공백, 탭 및 전각 공백은 공백 하나로 바뀝니다. 빈 줄은 유지됩니다. [**개행 문자 제거** 명령](delete_cr_wrap)과 비슷하지만, 이 명령은 합친 줄 사이에 공백을 삽입합니다.

선택 영역이 없으면 EmEditor가 문서 전체를 선택할지 묻습니다. 이 명령은 CSV 모드, 수직 선택 또는 다중 선택 상태, 필터로 줄이 숨겨져 있는 동안에는 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **줄 합치기**
- [모든 명령](../tools/all_commands): **변환** \> **줄 합치기**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_JOIN_LINES (4378)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.Format(eeFormatJoinLines);
```

### \[VBScript\]

```vbscript
document.selection.Format eeFormatJoinLines
```
