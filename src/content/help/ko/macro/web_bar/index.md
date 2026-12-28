# WebBar 개체

이 개체는 EmEditor의 웹 브라우저입니다. 사용하려면 `WebBar`라고 씁니다. V8 매크로에서는 `onLoad` 함수와 `web` 개체를 사용하여 페이지의 내용도 읽을 수 있습니다. [웹 페이지 읽기 (튜토리얼)](../tutorial/tutorial_webpage)을 참조하십시오.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`scrollX`](scrollx) | 스크롤 막대의 가로 위치를 반환합니다. |
| [`scrollY`](scrolly) | 스크롤 막대의 세로 위치를 반환합니다. |
| [`Visible`](visible) | 웹 브라우저를 표시하거나 숨깁니다. |

## 메서드

| 메서드 | 설명 |
| --- | --- |
| [`Open`](open) | 지정한 URL의 웹 사이트를 엽니다. |
| [`scrollBy`](scrollby) | 지정한 상대적인 양만큼 창을 스크롤합니다. |
| [`scrollTo`](scrollto) | 지정한 위치로 창을 스크롤합니다. |
| [`SetFocus`](set_focus) | 키보드 포커스를 웹 브라우저로 설정합니다. |

## 예시

### \[JavaScript\]

```javascript
WebBar.Open( "https://www.emeditor.com/" );
WebBar.SetFocus();
```

### \[VBScript\]

```vbscript
WebBar.Open "https://www.emeditor.com/"
WebBar.SetFocus
```

## 버전

EmEditor Professional 버전 23.0 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
scrollx
scrolly
visible
open
scrollby
scrollto
set_focus
```
