# 복사 명령

## 요약

선택 영역을 복사하거나 또는 현재 줄을 클립보드에 붙여넣기 합니다.

## 설명

선택한 텍스트를 복사하여 클립보드로 이동합니다. 이 명령을 실행한 후 커서를 다른 위치로 옮기고 [**붙여넣기** 명령](edit_paste)을 실행하여 선택한 내용을 넣을 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **복사**
- [모든 명령](../tools/all_commands): **편집** \> **복사** \> **복사**
- 도구 모음: ![복사 버튼](../../images/copy.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+C or CTRL+INSERT
- 기본 바로 가기 키 (Mac): ⌘C

## 플러그인 명령 ID

```
EEID_EDIT_COPY (4127)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.Copy(eeCopyUnicode);
```

### \[VBScript\]

```vbscript
document.selection.Copy eeCopyUnicode
```
