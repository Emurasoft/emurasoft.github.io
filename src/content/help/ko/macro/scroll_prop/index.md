# ScrollProp 개체

이 개체에는 **구성 속성**의 [**스크롤** 페이지](../../dlg/properties/scroll/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Scroll`](../config/scroll) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`DoubleLineScroll`](double_line_scroll) | 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **2줄 스크롤** 체크 박스에 해당합니다. |
| [`FastCursorMove`](fast_cursor_move) | 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **빠른 커서 움직임** 체크 박스에 해당합니다. |
| [`HalfPage`](half_page) | 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **1/2 페이지 스크롤** 체크 박스에 해당합니다. |
| [`HorizontalBar`](horizontal_bar) | 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **가로 스크롤 바** 드롭다운 목록 상자에 해당합니다. |
| [`HorizontalGrid`](horizontal_grid) | 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **가로 눈금** 체크 박스에 해당합니다. |
| [`HorizontalLine`](horizontal_line) | 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **가로 줄** 체크 박스에 해당합니다. |
| [`HorizontalPage`](horizontal_page) | 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **항상 1 페이지 가로 스크롤 활성화** 체크 박스에 해당합니다. |
| [`MoveCursorScroll`](move_cursor_scroll) | 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **스크롤링으로 커서 이동** 체크 박스에 해당합니다. |
| [`ShowOnlyActive`](show_only_active) | 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **활성 창에서만 스크롤 바 보이기** 체크 박스에 해당합니다. |
| [`Smooth`](smooth) | 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **부드럽게 스크롤** 체크 박스에 해당합니다. |
| [`SmoothSpeed`](smooth_speed) | 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **부드럽게 스크롤** 슬라이더에 해당합니다. |
| [`VerticalBar`](vertical_bar) | 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **세로 스크롤 바** 드롭다운 목록 상자에 해당합니다. |
| [`VerticalLine`](vertical_line) | 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **세로 줄** 체크 박스에 해당합니다. |
| [`VerticalPage`](vertical_page) | 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **항상 1 페이지 세로 스크롤 활성화** 체크 박스에 해당합니다. |

## 예시

### \[JavaScript\]

다음 예시는 부드러운 스크롤을 켭니다.

```javascript
cfg = document.Config;
cfg.Scroll.Smooth = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
double_line_scroll
fast_cursor_move
half_page
horizontal_bar
horizontal_grid
horizontal_line
horizontal_page
move_cursor_scroll
show_only_active
smooth
smooth_speed
vertical_bar
vertical_line
vertical_page
```
