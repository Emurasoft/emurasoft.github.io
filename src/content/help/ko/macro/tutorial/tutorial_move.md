# 커서 이동 (튜토리얼)

커서를 이동하려면 튜토리얼 매크로에 다음과 같이 네 번째 줄을 추가합니다.

### \[JavaScript\]

```javascript
document.selection.Text = "EmEditor supports macros.";
document.selection.NewLine();
document.selection.Text = "\tEmEditor is a text editor.";
document.selection.CharLeft( false, 12 );
```

### \[VBScript\]

```vbscript
document.selection.Text = "EmEditor supports macros."
document.selection.NewLine
document.selection.Text = Chr(9) & "EmEditor is a text editor."
document.selection.CharLeft False, 12
```
매크로를 저장하고 새 EmEditor 창에서 실행합니다. 커서가 줄의 끝에서 왼쪽으로 12문자 떨어진 위치, 즉 "text editor"의 첫 번째 't' 문자 위치에 있는 것을 확인할 수 있습니다.

[CharLeft 메서드](../selection/selection_charleft)는 커서를 지정한 문자 수만큼 왼쪽으로 이동합니다.

[CharLeft 메서드](../selection/selection_charleft)의 첫 번째 인수(false)는 선택 범위를 변경할지 여부를 지정합니다. 즉, 키보드의 왼쪽 화살표 키를 사용할 때 SHIFT 키를 함께 사용할지 여부를 지정합니다.

커서 이동을 조작하는 다음 메서드가 제공됩니다.
|  |  |
| --- | --- |
| [CharLeft](../selection/selection_charleft) | 커서를 지정한 문자 수만큼 왼쪽으로 이동합니다. 왼쪽 화살표 키와 같습니다. |
| [CharRight](../selection/selection_charright) | 커서를 지정한 문자 수만큼 오른쪽으로 이동합니다. 오른쪽 화살표 키와 같습니다. |
| [LineDown](../selection/selection_linedown) | 커서를 지정한 줄 수만큼 아래로 이동합니다. 아래쪽 화살표 키와 같습니다. |
| [LineUp](../selection/selection_lineup) | 커서를 지정한 줄 수만큼 위로 이동합니다. 위쪽 화살표 키와 같습니다. |
| [WordLeft](../selection/selection_wordleft) | 커서를 한 단어 왼쪽으로 이동합니다. CTRL + 왼쪽 화살표와 같습니다. |
| [WordRight](../selection/selection_wordright) | 커서를 한 단어 오른쪽으로 이동합니다. CTRL + 오른쪽 화살표와 같습니다. |
| [PageDown](../selection/selection_pagedown) | 커서를 한 페이지 아래로 이동합니다. PAGE DOWN 키와 같습니다. |
| [PageUp](../selection/selection_pageup) | 커서를 한 페이지 위로 이동합니다. PAGE UP 키와 같습니다. |
| [StartOfLine](../selection/selection_startofline) | 커서를 줄의 시작으로 이동합니다. HOME 키와 같습니다. |
| [EndOfLine](../selection/selection_endofline) | 커서를 줄의 끝으로 이동합니다. END 키와 같습니다. |
| [StartOfDocument](../selection/selection_startofdocument) | 커서를 문서의 시작으로 이동합니다. CTRL+ HOME과 같습니다. |
| [EndOfDocument](../selection/selection_endofdocument) | 커서를 문서의 끝으로 이동합니다. CTRL+ END와 같습니다. |
| [GoToBrace](../selection/selection_gotobrace) | 커서를 대응하는 괄호로 이동합니다. |

다음 메서드는 커서를 지정한 줄 또는 열 위치로 이동합니다.
|  |  |
| --- | --- |
| [SetActivePoint](../selection/selection_setactivepoint) | 커서 위치를 설정합니다. |
