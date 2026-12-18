# Markdown/HTML 미리 보기 명령
## 요약

현재 문서의 Markdown/HTML 미리 보기를 표시합니다.

## 설명

현재 문서의 Markdown/HTML 미리 보기를 표시하거나 숨깁니다. 이 명령은 [**웹 미리 보기** 플러그 인](../../howto/plugin/plugin_webpreview)을 사용하며, 이 플러그 인이 설치되어 있지 않으면 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **Markdown/HTML** \> **미리 보기**
- [모든 명령](../tools/all_commands): **편집** \> **Markdown/HTML** \> **미리 보기**
- 도구 모음: ![Markdown/HTML 미리 보기](../../images/plugin_webpreview.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음
- 기본 바로 가기 키 (Mac): ⌥⌘P

## 플러그인 명령 ID

```
EEID_MARKDOWN_PREVIEW (23275)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23275);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23275
```
