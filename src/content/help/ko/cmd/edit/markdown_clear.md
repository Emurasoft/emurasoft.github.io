# 모든 서식 지우기 명령

## 요약

선택한 텍스트에서 굵게, 기울임꼴 및 코드 서식을 제거합니다.

## 설명

선택한 텍스트에서 굵게, 기울임꼴 및 코드 서식을 제거합니다. 이 명령은 텍스트가 선택되어 있을 때만 사용할 수 있습니다.

HTML 문서에서는 이 명령이 Markdown 구문 대신 HTML 태그를 삽입합니다. 문서가 읽기 전용이면 이 명령을 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **Markdown/HTML** \> **모든 서식 지우기**
- [모든 명령](../tools/all_commands): **편집** \> **Markdown/HTML** \> **모든 서식 지우기**
- 도구 모음: ![모든 서식 지우기](../../images/markdown_clear.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_MARKDOWN_CLEAR (23276)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23276);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23276
```
