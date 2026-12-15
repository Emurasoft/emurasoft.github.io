# 선택 범위의 문자 변환 (튜토리얼)

선택 범위의 문자를 변환하려면 튜토리얼 매크로에 일곱 번째 줄을 추가합니다.

### \[JavaScript\]

```javascript
document.selection.Text = "EmEditor supports macros.";
document.selection.NewLine();
document.selection.Text = "\tEmEditor is a text editor.";
document.selection.CharLeft( false, 12 );
document.selection.DeleteLeft( 15 );
document.selection.CharRight( true, 9 );
document.selection.ChangeCase( eeCaseUpperCase );
```

### \[VBScript\]

```vbscript
document.selection.Text = "EmEditor supports macros."
document.selection.NewLine
document.selection.Text = Chr(9) & "EmEditor is a text editor."
document.selection.CharLeft False, 12
document.selection.DeleteLeft 15
document.selection.CharRight True, 9
document.selection.ChangeCase eeCaseUpperCase
```

위의 매크로를 저장하고 새 EmEditor 창에서 실행합니다. 선택한 텍스트의 문자가 대문자로 변환된 것을 확인할 수 있습니다.

TEXT EDITor.

[ChangeCase 메서드](../selection/selection_changecase)는 문자를 대문자로 변환할지 소문자로 변환할지를 지정하는 인수를 받습니다.

마찬가지로 선택 범위의 문자를 변환하는 다음 메서드가 제공됩니다. 메서드가 받는 인수에 대한 설명 등 자세한 내용은 각 메서드를 참조하십시오.
|  |  |
| --- | --- |
| [ChangeCase](../selection/selection_changecase) | 문자를 대문자 또는 소문자로 변환합니다. |
| [ChangeWidth](../selection/selection_changewidth) | 문자를 반자 또는 전자 문자로 변환합니다. |
| [Format](../selection/selection_format) | 선택 범위의 줄 바꿈 위치에 개행 문자를 삽입하거나 개행 문자를 삭제합니다. |
| [Indent](../selection/selection_indent) | 선택 범위로 지정한 부분을 들여쓰기합니다. |
| [Tabify](../selection/selection_tabify) | 선택 범위의 공백을 탭으로 변환합니다. |
| [UnIndent](../selection/selection_unindent) | 선택 범위로 지정한 부분을 내어쓰기합니다. |
| [Untabify](../selection/selection_untabify) | 선택 범위의 탭을 공백으로 변환합니다. |
