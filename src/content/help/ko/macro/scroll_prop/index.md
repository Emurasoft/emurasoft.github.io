# ScrollProp 개체

이 개체에는 **구성 속성**의 [**스크롤** 페이지](../../dlg/properties/scroll/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Scroll`](../config/scroll) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`DoubleLineScroll`](double_line_scroll) | 창을 한 번에 두 줄씩 스크롤할지 여부를 지정합니다. |
| [`FastCursorMove`](fast_cursor_move) | 화살표 키를 누르고 있는 동안 커서를 한 번에 두 글자 또는 두 줄씩 이동할지 여부를 지정합니다. |
| [`HalfPage`](half_page) | PageUp 및 PageDown 키로 반 페이지씩 스크롤할지 여부를 지정합니다. |
| [`HorizontalBar`](horizontal_bar) | 가로 스크롤 바를 언제 표시할지 지정합니다. |
| [`HorizontalGrid`](horizontal_grid) | 각 줄 아래에 가로선을 표시할지 여부를 지정합니다. |
| [`HorizontalLine`](horizontal_line) | 커서가 있는 줄에 가로선을 표시할지 여부를 지정합니다. |
| [`HorizontalPage`](horizontal_page) | 줄이 짧아도 항상 오른쪽으로 한 페이지 스크롤할 수 있게 할지 여부를 지정합니다. |
| [`MoveCursorScroll`](move_cursor_scroll) | 스크롤할 때 커서도 이동할지 여부를 지정합니다. |
| [`ShowOnlyActive`](show_only_active) | 분할된 창에서 활성 창에만 스크롤 바를 표시할지 여부를 지정합니다. |
| [`Smooth`](smooth) | 창을 부드럽게 스크롤할지 여부를 지정합니다. |
| [`SmoothSpeed`](smooth_speed) | 부드러운 스크롤의 속도를 지정합니다. |
| [`VerticalBar`](vertical_bar) | 세로 스크롤 바를 언제 표시할지 지정합니다. |
| [`VerticalLine`](vertical_line) | 커서가 있는 열에 세로선을 표시할지 여부를 지정합니다. |
| [`VerticalPage`](vertical_page) | 항상 마지막 줄 다음으로 한 페이지 더 아래로 스크롤할 수 있게 할지 여부를 지정합니다. |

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
