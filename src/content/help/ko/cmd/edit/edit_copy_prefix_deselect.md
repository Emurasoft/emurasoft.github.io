# 따옴표 내 복사 및 선택 취소 명령

## 요약

선택 영역을 따옴표 내 복사하여 클립보드에 붙여놓고 텍스트 선택을 취소합니다.

## 설명

선택 영역을 따옴표 내 복사하여 클립보드에 붙여놓고 텍스트 선택을 취소합니다.
이 명령은 [**따옴표 내 복사** 명령](edit_copy) 후 [**취소** 명령](escape) 을 실행 하는 것과 동일하게 작용됩니다.
이 명령 후에 다른 위치로 커서를 움직여 [**붙여넣기** 명령](edit_paste) 을 실행 하여 선택 사항을 붙여 넣을 수 있습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **복사**
\> **따옴표 내 복사 및 선택 취소**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+SHIFT+Q

## 플러그인 명령 ID

```
EEID_EDIT_COPY_PREFIX_DESELECT (4131)
```

## 매크로

## \[JavaScript\]

```javascript
editor.ExecuteCommandByID (4131);
```

## \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4131
```
