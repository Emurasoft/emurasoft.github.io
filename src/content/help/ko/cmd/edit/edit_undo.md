# 실행 취소 명령

## 요약

마지막 작업 실행을 취소합니다.

## 설명

마지막 작업을 실행 취소합니다. 이 명령을 반복하면 이전의 연속된 여러 작업을 실행 취소할 수 있습니다. [**사용자 지정** 대화 상자](../../dlg/customize/index)의 [**편집** 페이지](../../dlg/customize/edit/index)에서 **한 글자씩 실행 취소** 체크 박스가 선택되어 있으면 문자열 삽입이 한 글자씩 실행 취소됩니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **실행 취소**
- [모든 명령](../tools/all_commands): **편집** \> **실행 취소** \> **실행 취소**
- 도구 모음: ![실행 취소 버튼](../../images/editundo.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+Z or ALT+BACKSPACE
- 기본 바로 가기 키 (Mac): ⌘Z

## 플러그인 명령 ID

```
EEID_EDIT_UNDO (4124)
```

## 매크로

### \[JavaScript\]

```javascript
document.Undo();
```

### \[VBScript\]

```vbscript
document.Undo
```
