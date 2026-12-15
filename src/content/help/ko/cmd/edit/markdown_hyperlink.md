# 하이퍼링크 명령

## 요약

하이퍼링크를 삽입합니다.

## 설명

[**위치 선택** 대화 상자](../../dlg/select_location/index)를 표시하고, 지정한 위치에 대한 하이퍼링크를 삽입합니다. 텍스트가 선택되어 있으면 선택한 텍스트가 링크 텍스트가 됩니다.

HTML 문서에서는 이 명령이 Markdown 구문 대신 HTML 태그를 삽입합니다. 문서가 읽기 전용이면 이 명령을 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **Markdown/HTML** \> **하이퍼링크**
- [모든 명령](../tools/all_commands): **편집** \> **Markdown/HTML** \> **하이퍼링크**
- 도구 모음: ![하이퍼링크 버튼](../../images/hyperlink.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_MARKDOWN_HYPERLINK (23271)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23271);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23271
```
