# 삭제 명령

## 요약

선택 영역을 삭제하거나, 또는 오른쪽 커서에서 하나의 문자를 삭제합니다.

## 설명

선택한 텍스트가 있으면 삭제하고, 선택한 텍스트가 없으면 커서 오른쪽의 문자 하나를 삭제합니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **삭제**
- [모든 명령](../tools/all_commands): **편집** \> **삭제** \> **오른쪽 문자 삭제**
- 도구 모음: ![삭제 버튼](../../images/delete.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: SHIFT+BACKSPACE or DELETE
- 기본 바로 가기 키 (Mac): ⌦, ⌃D

## 플러그인 명령 ID

```
EEID_DELETE (4135)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.Delete(1);
```

### \[VBScript\]

```vbscript
document.selection.Delete 1
```
