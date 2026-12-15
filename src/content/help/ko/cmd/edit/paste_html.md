# HTML로 붙여넣기 명령

## 요약

클립보드 내용을 HTML 형식으로 붙여넣기.

## 설명

클립보드 내용을 HTML 형식으로 붙여넣습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **붙여넣기** \> **HTML로 붙여넣기**
- 도구 모음: ![HTML로 붙여넣기](../../images/paste_html.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_PASTE_HTML (4071)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.Paste(eeCopyHTML);
```

### \[VBScript\]

```vbscript
document.selection.Paste eeCopyHTML
```
