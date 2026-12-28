# Window 개체

이 개체는 EmEditor의 창입니다. 속성과 메서드는 `alert( "Hello!" )` 또는 `status = "Done!"`처럼 개체 이름 없이 쓸 수 있습니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Caption`](caption) | 창의 캡션 텍스트를 반환합니다. |
| [`Children`](children) | 자식 창을 나타내는 Windows 컬렉션을 반환합니다. |
| [`ClassName`](class_name) | 창의 클래스 이름을 반환합니다. |
| [`clipboardData`](clipboarddata) | clipboardData 개체를 반환합니다. |
| [`CombineHistory`](combine_history) | 실행 취소/다시 실행 기록을 결합할지 여부를 반환하거나 설정합니다. |
| [`DiscardUndo`](discard_undo) | 바꾸기, 삽입 또는 삭제의 속도를 높이기 위해 EmEditor가 실행 취소 정보를 버리는지 여부를 반환하거나 설정합니다. |
| [`document`](window_document) | Document 개체를 반환합니다. |
| [`DroppedFiles`](droppedfiles) | DroppedFiles 컬렉션을 반환합니다. |
| [`editor`](window_editor) | Editor 개체를 반환합니다. |
| [`Enabled`](enabled) | 창에서 마우스 및 키보드 입력이 사용 가능한지 여부를 반환합니다. |
| [`ExStyle`](exstyle) | 지정한 창의 확장 스타일을 반환합니다. |
| [`Height`](height) | 창의 높이를 반환하거나 설정합니다. |
| [`hWnd`](hwnd) | 창의 핸들 값을 검색하거나 설정합니다. |
| [`Id`](id) | 창의 식별자를 반환합니다. |
| [`Interface`](interface) | Interface 개체를 반환합니다. |
| [`LeftX`](leftx) | 지정한 창의 가로 위치를 픽셀 단위로 반환하거나 설정합니다. |
| [`OutputBar`](output_bar) | OutputBar 개체를 반환합니다. |
| [`Parent`](parent) | 부모 창 개체를 반환합니다. |
| [`ProcessID`](process_id) | 프로세스 식별자를 반환합니다. |
| [`Redraw`](window_redraw) | EmEditor의 변경 내용을 다시 그리도록 허용하거나 다시 그리지 않도록 합니다. |
| [`ScriptFullName`](scriptfullname) | 현재 실행 중인 매크로 파일의 전체 경로와 파일 이름을 검색합니다. |
| [`ScriptName`](scriptname) | 현재 실행 중인 매크로 파일의 파일 이름만 검색합니다. |
| [`scrollX`](window_scrollx) | 스크롤 막대의 가로 위치를 반환하거나 설정합니다. |
| [`scrollY`](window_scrolly) | 스크롤 막대의 세로 위치를 반환하거나 설정합니다. |
| [`shell`](shell) | Shell 개체를 반환합니다. |
| [`status`](window_status) | 상태 표시줄에 표시되는 문자열을 검색하거나 설정합니다. |
| [`Style`](style) | 지정한 창의 스타일을 반환합니다. |
| [`ThreadID`](thread_id) | 창을 만든 스레드의 식별자를 반환합니다. |
| [`Top`](top) | 지정한 창의 세로 위치를 픽셀 단위로 반환하거나 설정합니다. |
| [`Valid`](valid) | 창 핸들이 유효한지 여부를 반환합니다. |
| [`Visible`](visible) | 창이 표시되는지 여부를 반환합니다. |
| [`WebBar`](web_bar) | WebBar 개체를 반환합니다. |
| [`Width`](width) | 창의 너비를 반환하거나 설정합니다. |

## 메서드

| 메서드 | 설명 |
| --- | --- |
| [`alert`](window_alert) | 확인 버튼이 있는 간단한 대화 상자에 메시지를 표시합니다. |
| [`close`](window_close) | 창을 닫습니다. |
| [`confirm`](window_confirm) | 확인 버튼과 취소 버튼이 있는 간단한 대화 상자에 메시지를 표시합니다. |
| [`CreatePopupMenu`](createpopupmenu) | 팝업 메뉴를 만듭니다. |
| [`FindWindow`](find_window) | 클래스 이름 또는 창 제목(또는 둘 다)으로 자식 Window 개체를 찾습니다. |
| [`FindWindowByID`](find_window_by_id) | 창 식별자로 자식 창 개체를 찾습니다. |
| [`print`](window_print) | 인쇄 대화 상자를 표시합니다. |
| [`prompt`](window_prompt) | 문자열을 입력하는 대화 상자를 표시합니다. |
| [`Quit`](quit) | 매크로 실행을 종료합니다. |
| [`scrollBy`](window_scrollby) | 지정한 상대적인 양만큼 창을 스크롤합니다. |
| [`scrollTo`](window_scrollto) | 지정한 위치로 창을 스크롤합니다. |
| [`SetFocus`](set_focus) | 키보드 포커스를 창으로 설정합니다. |
| [`SetForeground`](set_foreground) | 창을 전경으로 가져옵니다. |
| [`SetPosition`](set_position) | 창의 크기와 위치를 설정합니다. |
| [`ShowTip`](show_tip) | 도구 설명을 표시합니다. |
| [`Sleep`](window_sleep) | 지정한 시간(밀리초) 동안 매크로 실행을 일시 중지합니다. |

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
caption
children
class_name
clipboarddata
combine_history
createpopupmenu
discard_undo
droppedfiles
enabled
exstyle
find_window
find_window_by_id
height
hwnd
id
interface
leftx
output_bar
parent
process_id
quit
scriptfullname
scriptname
set_focus
set_foreground
set_position
shell
show_tip
style
thread_id
top
valid
visible
web_bar
width
window_alert
window_close
window_confirm
window_document
window_editor
window_print
window_prompt
window_redraw
window_scrollby
window_scrollto
window_scrollx
window_scrolly
window_sleep
window_status
```
