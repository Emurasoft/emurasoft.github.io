# 모두 선택 명령

## 요약

모든 텍스트를 선택합니다.

## 설명

현재 문서의 모든 문자를 선택합니다. CSV 문서의 셀 선택 모드에서는 이 명령이 모든 셀을 선택합니다. 제목 줄이나 제목 열이 설정되어 있으면 첫 번째 모두 선택에서는 그 부분이 제외되고, 두 번째 모두 선택에서 그 부분도 선택됩니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **모두 선택**
- [모든 명령](../tools/all_commands): **편집** \> **선택 확장** \> **모두 선택**
- 도구 모음: ![모두 선택](../../images/edit_select_all.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+A
- 기본 바로 가기 키 (Mac): ⌘A

## 플러그인 명령 ID

```
EEID_EDIT_SELECT_ALL (4136)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.SelectAll();
```

### \[VBScript\]

```vbscript
document.selection.SelectAll
```
