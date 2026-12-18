# 개행 문자 삽입 명령

## 요약

현재 선택 영역의 줄 바꿈 지점에 개행 문자를 삽입합니다.

## 설명

선택 영역의 줄 바꿈 위치에 개행 문자를 삽입합니다. [**줄 나누기** 명령](split_lines)과 비슷하지만, 이 명령은 개행 문자 앞에 있는 각 줄의 공백을 제거하지 않습니다. 개행 문자는 현재 줄에서 사용하는 개행 문자와 같게 됩니다.

선택 영역이 없으면 EmEditor가 문서 전체를 선택할지 묻습니다. 이 명령은 문서가 줄 바꾸기 상태(**줄 바꿈 없음**이 아님)일 때만 사용할 수 있으며, 수직 선택 또는 다중 선택 상태에서는 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **개행 문자 삽입**
- [모든 명령](../tools/all_commands): **변환** \> **개행 문자 삽입**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_INSERT_CR_WRAP (4143)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.Format(eeFormatInsertNL);
```

### \[VBScript\]

```vbscript
document.selection.Format eeFormatInsertNL
```
