# 선택 범위 변경 (튜토리얼)

선택 범위를 변경하려면 튜토리얼 매크로에 여섯 번째 줄을 추가합니다.

### \[JavaScript\]

```javascript
document.selection.Text = "EmEditor supports macros.";
document.selection.NewLine();
document.selection.Text = "\tEmEditor is a text editor.";
document.selection.CharLeft( false, 12 );
document.selection.DeleteLeft( 15 );
document.selection.CharRight( true, 9 );
```

### \[VBScript\]

```vbscript
document.selection.Text = "EmEditor supports macros."
document.selection.NewLine
document.selection.Text = Chr(9) & "EmEditor is a text editor."
document.selection.CharLeft False, 12
document.selection.DeleteLeft 15
document.selection.CharRight True, 9
```
위의 매크로를 저장하고 새 EmEditor 창에서 실행합니다. 다음 텍스트에서 "text edit" 부분이 강조 표시되는 것을 확인할 수 있습니다.

text editor.

[CharRight 메서드](../selection/selection_charright)의 첫 번째 매개 변수에 true를 전달했기 때문에 커서가 이동하면서 선택 범위도 변경되었습니다. 이는 SHIFT 키를 누른 채로 오른쪽 화살표 키를 누른 것과 같은 효과입니다.

마찬가지로 커서 이동 메서드 대부분은 선택 범위를 변경하는 인수를 받습니다([커서 이동](tutorial_move) 참조).

선택 범위를 변경하는 메서드는 이 밖에도 있습니다.
|  |  |
| --- | --- |
| [SelectAll](../selection/selection_selectall) | 텍스트 전체를 선택합니다. CTRL + A 키와 같습니다. |
| [SelectLine](../selection/selection_selectline) | 커서가 있는 줄을 선택합니다. |
| [SelectWord](../selection/selection_selectword) | 커서 위치의 단어 전체를 선택합니다. |
| [Collapse](../selection/selection_collapse) | 현재 선택을 해제합니다. ESC 키와 같습니다. |

다음 속성에서 선택 범위의 상태를 설정하거나 확인할 수 있습니다.
|  |  |
| --- | --- |
| [IsActiveEndGreater](../selection/selection_isactiveendgreater) | 활성 지점이 선택 범위의 끝 부분과 일치하는지 여부를 나타냅니다. |
| [IsEmpty](../selection/selection_isempty) | 선택 범위가 비어 있는지 여부를 나타냅니다. |
| [Mode](../selection/selection_mode) | 선택 유형(세로 선택, 줄 선택 등)을 가져오거나 설정합니다. |
