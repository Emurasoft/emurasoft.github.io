# 문자 삭제 (튜토리얼)

문자를 삭제하려면 튜토리얼 매크로에 다섯 번째 줄을 추가합니다.

### \[JavaScript\]

```javascript
document.selection.Text = "EmEditor supports macros.";
document.selection.NewLine();
document.selection.Text = "\tEmEditor is a text editor.";
document.selection.CharLeft( false, 12 );
document.selection.DeleteLeft( 15 );
```

### \[VBScript\]

```vbscript
document.selection.Text = "EmEditor supports macros."
document.selection.NewLine
document.selection.Text = Chr(9) & "EmEditor is a text editor."
document.selection.CharLeft False, 12
document.selection.DeleteLeft 15
```

위의 매크로를 저장하고 새 EmEditor 창에서 실행합니다. text editor의 왼쪽에서 15개 문자(즉, "(tab)EmEditor is a ")가 삭제된 것을 확인할 수 있습니다. 이제 텍스트는 다음과 같이 표시됩니다.

"EmEditor supports macros."

"text editor."

[DeleteLeft 메서드](../selection/selection_deleteleft)는 문자열의 왼쪽에서 지정한 수만큼 문자를 삭제합니다. 텍스트가 선택되어 있으면 선택한 텍스트가 삭제되며, 키보드에서 Backspace 키를 누른 것과 같은 효과입니다.

마찬가지로 문자를 삭제하는 다음 메서드가 제공됩니다.
|  |  |
| --- | --- |
| [Delete](../selection/selection_delete) | 선택한 텍스트를 삭제합니다. 선택한 텍스트가 없으면 문자열의 오른쪽에서 지정한 수만큼<br> 문자를 삭제합니다. Delete 키와 같습니다. |
| [DeleteLeft](../selection/selection_deleteleft) | 선택한 텍스트를 삭제합니다. 선택한 텍스트가 없으면 문자열의 왼쪽에서 지정한 수만큼 문자를 삭제합니다. Backspace 키와 같습니다. |

메서드를 조합하여 단어나 줄을 삭제할 수 있습니다.

### \[JavaScript\]

|  |  |
| --- | --- |
| 단어를 삭제합니다. | document.selection.SelectWord();<br> document.selection.Delete(); |
| 커서 왼쪽의 단어를 삭제합니다. | document.selection.WordLeft(true);<br> document.selection.Delete(); |
| 커서 오른쪽의 단어를 삭제합니다. | document.selection.WordRight(true);<br> document.selection.Delete(); |
| 줄을 삭제합니다. | document.selection.SelectLine();<br> document.selection.Delete(); |
| 줄의 왼쪽 부분을 삭제합니다. | document.selection.StartOfLine(true, eeLineLogical);<br> document.selection.Delete(); |
| 줄의 오른쪽 부분을 삭제합니다. | document.selection.EndOfLine(true, eeLineLogical);<br> document.selection.Delete(); |
| 문서 전체를 삭제합니다. | document.selection.SelectAll();<br> document.selection.Delete(); |

### \[VBScript\]

|  |  |
| --- | --- |
| 단어를 삭제합니다. | document.selection.SelectWord<br> document.selection.Delete |
| 커서 왼쪽의 단어를 삭제합니다. | document.selection.WordLeft True<br> document.selection.Delete |
| 커서 오른쪽의 단어를 삭제합니다. | document.selection.WordRight True<br> document.selection.Delete |
| 줄을 삭제합니다. | document.selection.SelectLine<br> document.selection.Delete |
| 줄의 왼쪽 부분을 삭제합니다. | document.selection.StartOfLine True, eeLineLogical<br> document.selection.Delete |
| 줄의 오른쪽 부분을 삭제합니다. | document.selection.EndOfLine True, eeLineLogical<br> document.selection.Delete |
| 문서 전체를 삭제합니다. | document.selection.SelectAll<br> document.selection.Delete |
