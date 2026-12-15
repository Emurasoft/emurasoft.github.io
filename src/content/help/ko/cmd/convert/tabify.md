# 탭으로 바꾸기 명령

## 요약

탭으로 동일 공백을 변환합니다.

## 설명

각 줄의 시작 부분에 있는 선택한 공백을 탭으로 변환합니다. 변환되는 공백의 수는 탭 하나에 설정된 공백 수와 같아야 하며, 이 값은 [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)에서 설정할 수 있습니다.

선택 영역이 없으면 EmEditor가 문서 전체를 선택할지 묻습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **탭으로 바꾸기**
- [모든 명령](../tools/all_commands): **변환** \> **탭으로 바꾸기**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_TABIFY (4356)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.Tabify();
```

### \[VBScript\]

```vbscript
document.selection.Tabify
```
