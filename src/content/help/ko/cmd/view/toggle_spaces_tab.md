# 탭 대신 공백 삽입 명령

## 요약

탭 대신 공백을 삽입합니다.

## 설명

Tab 키를 누를 때 들여쓰기에 탭 문자 대신 공백을 삽입합니다. .editorconfig 파일에서 문서의 `indent_style`을 지정하면 이 명령을 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **보기** \> **탭/들여쓰기** \> **탭 대신 공백 삽입**
- [모든 명령](../tools/all_commands): **보기** \> **탭/들여쓰기** \> **탭 대신 공백 삽입**
- 도구 모음: ![탭에 공백 삽입](../../images/space_tab24x16.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_TOGGLE_SPACES_TAB (4541)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4541);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4541
```
