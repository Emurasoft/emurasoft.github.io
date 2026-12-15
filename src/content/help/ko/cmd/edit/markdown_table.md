# 테이블 명령

## 요약

표를 삽입합니다.

## 설명

[**표 삽입** 대화 상자](../../dlg/table/index)를 표시하고, 지정한 행 수와 열 수의 표를 삽입합니다.

HTML 문서에서는 이 명령이 Markdown 구문 대신 HTML 태그를 삽입합니다. 문서가 읽기 전용이면 이 명령을 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **Markdown/HTML** \> **테이블**
- [모든 명령](../tools/all_commands): **편집** \> **Markdown/HTML** \> **테이블**
- 도구 모음: ![테이블 버튼](../../images/table.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_MARKDOWN_TABLE (23273)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23273);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23273
```
