# 실행 취소 명령

## 요약

마지막 작업을 실행 취소합니다.

## 설명

마지막 작업을 실행 취소합니다. 이 명령을 반복하면 이전의 여러 연속된 작업들을 실행 취소할 수 있습니다.
실행을 취소할수 있는 최대의 작업 수는 속성 대화 상자 아래 [**일반** 탭](../../dlg/properties/general/index) 의 **\[실행 취소\] 최대 수** 텍스트 박스에서 지정할 수 있습니다.
[**사용자 지정 대화 상자**](../../dlg/customize/index) 아래 [**편집** 탭](../../dlg/customize/edit/index) 의 **한 글자씩 실행 취소** 체크 박스가
체크되어 있다면 문자열 삽입은 한 글자씩 실행 취소 될 것입니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **실행 취소**
- [모든 명령](../tools/all_commands): **편집** \> **실행 취소**
- 도구 모음: ![실행 취소 버튼](../../images/editundo.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+Z 또는 ALT+BACKSPACE

## 플러그인 명령 ID

```
EEID_EDIT_UNDO (4124)
```

## 매크로

## \[JavaScript\]

```javascript
document.Undo();
```

## \[VBScript\]

```vbscript
document.Undo
```
