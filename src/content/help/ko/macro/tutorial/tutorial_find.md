# 문자열 찾기 (튜토리얼)

문자열을 찾으려면 튜토리얼 매크로에 여덟 번째 줄을 추가합니다.

### \[JavaScript\]

```javascript
document.selection.Text = "EmEditor supports macros.";
document.selection.NewLine();
document.selection.Text = "\tEmEditor is a text editor.";
document.selection.CharLeft( false, 12 );
document.selection.DeleteLeft( 15 );
document.selection.CharRight( true, 9 );
document.selection.ChangeCase( eeCaseUpperCase );
if( document.selection.Find( "Em", eeFindPrevious ) )  alert( "Found!");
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
If document.selection.Find( "Em", eeFindPrevious ) Then alert "Found!"
```
위의 매크로를 저장하고 새 EmEditor 창에서 실행합니다. "Em"이 검색되고 "Found!"라는 텍스트가 있는 메시지 상자가 표시됩니다.

[Find 메서드](../selection/selection_find)의 첫 번째 인수는 검색할 문자열을 지정하고, 두 번째 인수는 검색 방법을 알려 주는 플래그를 지정합니다. 이 예시에서는 두 번째 인수로 eeFindPrevious를 지정하여 현재 커서 위치에서 파일의 맨 위쪽으로 거꾸로 검색합니다.

[Find 메서드](../selection/selection_find)는 검색 문자열을 찾으면 1을 반환하고, 찾지 못하면 0을 반환합니다. 이 예시에서는 검색 문자열을 찾아 1이 반환되므로 Then 절, 즉 [alert 메서드](../window/window_alert)가 실행됩니다.

[alert 메서드](../window/window_alert)는 확인 버튼과 인수로 받은 문자열이 있는 간단한 메시지 상자를 표시합니다. 이 튜토리얼에서는 "Found!"라는 텍스트를 표시합니다.

[Find 메서드](../selection/selection_find)의 두 번째 인수에는 다양한 플래그를 지정할 수 있습니다. 자세한 내용은 [Find 메서드](../selection/selection_find)의 인수 설명을 참조하십시오.

일반적으로 검색 문자열을 찾지 못해도 매크로 실행은 종료되지 않습니다. 하지만 예외가 있습니다. **매크로** 메뉴의 [**임시 옵션으로 실행** 명령](../../cmd/macros/macro_run_options)에서 **검색 실패 시 중지** 체크 박스를 선택한 상태로 매크로를 실행하면, 검색 문자열을 찾지 못했을 때 매크로 실행이 종료됩니다.

**임시 옵션으로 실행** 명령을 사용하면 유연한 방식으로 검색할 수 있습니다. 예를 들어 찾기 및 바꾸기와 같은 작업을 반복하려는데 작업이 몇 번 일어날지 모르는 경우, 반복 횟수를 필요하다고 생각되는 것보다 크게 지정하면 매크로를 수정하지 않고도 검색이 실패할 때 종료되도록 할 수 있습니다.

**임시 옵션으로 실행** 명령을 사용하지 않고 검색 실패 시 매크로 실행을 종료하려면 매크로를 수정해야 합니다. 즉, [Find 메서드](../selection/selection_find)가 0을 반환하면 매크로를 종료합니다. 다음 코드가 이를 수행합니다.

### \[JavaScript\]

```javascript
if( !document.selection.Find( "xx", eeFindPrevious ) )  throw new
Error("Cannot find xx");
```

### \[VBScript\]

```vbscript
If Not document.selection.Find( "xx", eeFindPrevious )  Then Err.Raise _
vbObjectError + 1, "Find Error", "Cannot find xx"
```
또한 [FindRepeat 메서드](../selection/selection_findrepeat)를 사용하면 이전에 검색한 문자열을 다시 검색하거나 커서가 있는 단어를 검색할 수 있습니다. [FindRepeat 메서드](../selection/selection_findrepeat)의 플래그를 다음과 같이 지정하면 해당하는 바로 가기 키 명령과 같은 검색을 수행합니다.
|  |  |
| --- | --- |
| eeFindRepeatNext | 이전에 검색한 문자열을 현재 커서 위치에서 앞쪽으로 다시 검색합니다. F3과 같습니다. |
| eeFindRepeatPrevious | 이전에 검색한 문자열을 현재 커서 위치에서 뒤쪽으로 다시 검색합니다. Shift + F3과 같습니다. |
| eeFindRepeatNext + eeFindRepeatWord | 선택한 문자열 또는 커서 위치의 단어를 현재 커서 위치에서 앞쪽으로 검색합니다. CTRL + F3과 같습니다. |
| eeFindRepeatPrevious + eeFindRepeatWord | 선택한 문자열 또는 커서 위치의 단어를 현재 커서 위치에서 뒤쪽으로 검색합니다. CTRL + SHIFT + F3과 같습니다. |
