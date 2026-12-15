# 웹 브라우저 명령

## 요약

웹 브라우저를 표시하거나 숨깁니다.

## 설명

웹 브라우저를 표시하거나 숨깁니다. Microsoft Edge WebView2 런타임을 사용할 수 없으면 이 명령을 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **보기** \> **웹 브라우저**
- [모든 명령](../tools/all_commands): **보기** \> **웹 브라우저**
- 도구 모음: ![웹 브라우저](../../images/view_web.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_VIEW_WEB (23243)
```

## 매크로

### \[JavaScript\]

```javascript
WebBar.Visible = !WebBar.Visible;
```

### \[VBScript\]

```vbscript
WebBar.Visible = Not WebBar.Visible
```
