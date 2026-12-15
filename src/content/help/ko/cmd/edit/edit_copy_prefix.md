# 따옴표 내 복사 명령

## 요약

선택 영역을 따옴표로 묶어 클립보드에 복사합니다.

## 설명

각 줄의 시작 부분에 인용 부호를 붙여 선택한 텍스트를 복사하고 클립보드에 넣습니다. 이 명령을 실행한 후 커서를 다른 위치로 옮기고 [**붙여넣기** 명령](edit_paste)을 실행하여 선택한 내용을 넣을 수 있습니다. 텍스트가 선택되어 있지 않거나, 세로 선택이거나, 다중 선택이 있으면 이 명령을 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **따옴표 내 텍스트 복사**
- [모든 명령](../tools/all_commands): **편집** \> **복사** \> **따옴표 내 복사**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_EDIT_COPY_PREFIX (4130)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.Copy(eeCopyQuotes);
```

### \[VBScript\]

```vbscript
document.selection.Copy eeCopyQuotes
```
