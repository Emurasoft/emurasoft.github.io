# 문서 탭으로 바꾸기 명령

## 요약

문서 전체에서 동일 공백을 탭으로 변환합니다.

## 설명

문서 전체에서 모든 줄의 시작 부분에 있는 공백을 탭으로 변환합니다. 변환되는 공백의 수는 탭 하나에 설정된 공백 수와 같아야 하며, 이 값은 [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)에서 설정할 수 있습니다. 문서 전체를 선택한 후 [**탭으로 바꾸기** 명령](../convert/tabify)을 실행하는 것과 같지만, 이 명령은 선택 영역을 확장하지 않습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **고급** \> **문서 탭으로 바꾸기**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_SPACE_TO_TAB (4355)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4355);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4355
```
