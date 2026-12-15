# 글머리 기호 명령

## 요약

선택한 줄을 글머리 기호 목록으로 만들거나, 다시 단락으로 되돌립니다.

## 설명

현재 줄 또는 선택한 줄을 순서 없는 목록(글머리 기호 목록)의 항목으로 만듭니다. Markdown 문서에서 그 줄이 이미 글머리 기호 목록 항목이면 이 명령은 그 줄을 다시 문단으로 되돌립니다.

HTML 문서에서는 이 명령이 Markdown 구문 대신 HTML 태그를 삽입합니다. 문서가 읽기 전용이면 이 명령을 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **Markdown/HTML** \> **글머리 기호**
- [모든 명령](../tools/all_commands): **편집** \> **Markdown/HTML** \> **글머리 기호**
- 도구 모음: ![글머리 기호 버튼](../../images/bullets.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_MARKDOWN_BULLETS (23266)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23266);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23266
```
