# 문자열 바꾸기 (튜토리얼)

문자열을 바꾸려면 튜토리얼 매크로에 아홉 번째 줄과 열 번째 줄을 추가합니다.

## \[JavaScript\]

```javascript
document.selection.Text = "EmEditor supports macros.";
document.selection.NewLine();
document.selection.Text = "\tEmEditor is a text editor.";
document.selection.CharLeft( false, 12 );
document.selection.DeleteLeft( 15 );
document.selection.CharRight( true, 9 );
document.selection.ChangeCase( eeCaseUpperCase );
if( document.selection.Find( "Em", eeFindPrevious ) )  alert( "Found!");
n = document.selection.Replace( "editor", "######", eeReplaceAll );
alert( n + " strings found!" );
```

## \[VBScript\]

```vbscript
document.selection.Text = "EmEditor supports macros."
document.selection.NewLine
document.selection.Text = Chr(9) & "EmEditor is a text editor."
document.selection.CharLeft False, 12
document.selection.DeleteLeft 15
document.selection.CharRight True, 9
document.selection.ChangeCase eeCaseUpperCase
If document.selection.Find( "Em", eeFindPrevious ) Then alert "Found!"
n = document.selection.Replace( "editor", "######", eeReplaceAll )
alert n & " strings found!"
```
위의 매크로를 저장하고 새 EmEditor 창에서 실행합니다. "editor" 문자열 두 개가 대/소문자 구분 없이 검색되어 "######" 문자열로 바뀐 다음 "2 strings found!"라는 텍스트가 있는 메시지 상자가 표시되는 것을 확인할 수 있습니다.

[Replace 메서드](../selection/selection_replace)의 첫 번째 인수는 검색할 문자열을, 두 번째 인수는 바꿀 문자열을, 세 번째 인수는 플래그의 조합을 지정합니다. 이 메서드는 바뀐 문자열의 수를 반환합니다. 세 번째 인수에 eeReplaceAll을 지정하면 메서드가 문자열을 한 번에 바꾸므로 1보다 큰 수를 반환할 수 있습니다. 세 번째 인수의 플래그에 대한 자세한 내용은 [Replace 메서드](../selection/selection_replace)의 인수 설명을 참조하십시오.

[Replace 메서드](../selection/selection_replace)에서도 [Find 메서드](../selection/selection_find)와 마찬가지로 일반적으로 검색 문자열을 찾지 못해도 매크로 실행은 종료되지 않습니다. 하지만 예외가 있습니다. **매크로** 메뉴에서 [임시 옵션으로 매크로 실행 명령](../../cmd/macros/macro_run_options)을 선택하여 [매크로 임시 옵션 대화 상자](../../dlg/macro_temp_options/index)를 표시하고 **검색 실패 시 중지** 체크 박스를 선택한 상태로 매크로를 실행하면, 검색 문자열을 찾지 못했을 때 매크로 실행이 종료됩니다. 자세한 내용은 이 튜토리얼의 [문자열 찾기](tutorial_find)를 참조하십시오.
