# MsgBox 메서드 (PopupMenu 개체)

개체가 제공하는 정보를 바탕으로 대화 상자를 표시하고, 선택한 버튼, 라디오 단추 또는 명령 링크의 식별자를 검색합니다. 이 메서드는 구분선 항목과 하위 메뉴를 무시합니다.

### \[JavaScript\]

```javascript
id = popupmenu.MsgBox( strMessage[, strMessage2[, flags]] );
```

### \[VBScript\]

```vbscript
id = popupmenu.MsgBox( strMessage[, strMessage2[, flags]] )
```

## 매개 변수

`strMessage`

표시할 메시지를 지정합니다.

`strMessage2`

선택 사항입니다. 첫 번째 메시지 아래에 표시할 추가 메시지를 지정합니다.

`flags`

선택 사항입니다. 다음 값의 조합을 지정합니다. eeCommandLinks와 eeRadioButtons는 함께 사용할 수 없습니다.

|  |  |
| --- | --- |
| eeCommandLinks | 메뉴 항목을 누름 단추 대신 명령 링크로 표시합니다. |
| eeRadioButtons | 메뉴 항목을 누름 단추 대신 라디오 단추로 표시합니다. |
| eeHideStopMacro | 대화 상자에서 매크로 중지 체크 박스를 숨깁니다. |
| eeIconStop | 대화 상자에 정지 표시 아이콘이 나타납니다. |
| eeIconExclamation | 대화 상자에 느낌표 아이콘이 나타납니다. |
| eeIconInformation | 대화 상자에 원 안에 소문자 i가 있는 아이콘이 나타납니다. |

## 반환 값

선택한 버튼, 라디오 단추 또는 명령 링크의 식별자를 반환합니다. **취소** 버튼을 선택하거나 메뉴에 항목이 없으면 0을 반환합니다.

## 참고

eeMenuChecked로 추가한 첫 번째 항목이 기본 버튼 또는 처음에 선택되는 라디오 단추가 됩니다. 사용자가 **매크로 중지** 체크 박스를 선택하면 매크로가 중지됩니다.

## 예시

### \[JavaScript\]

```javascript
menu = CreatePopupMenu();
menu.Add( "Button 1", 1, eeMenuChecked );
menu.Add( "Button 2", 2 );
result = menu.MsgBox( "Header", "Body", eeIconInformation );
if( result != 0 ) alert( menu.GetText( result ) );
result = menu.MsgBox( "Header", "Body", eeCommandLinks | eeIconExclamation );
if( result != 0 ) alert( menu.GetText( result ) );
result = menu.MsgBox( "Header", "Body", eeRadioButtons | eeIconStop | eeHideStopMacro );
if( result != 0 ) alert( menu.GetText( result ) );
```

### \[VBScript\]

```vbscript
Set menu = CreatePopupMenu()
menu.Add "Button 1", 1, eeMenuChecked
menu.Add "Button 2", 2
result = menu.MsgBox( "Header", "Body", eeIconInformation )
If result <> 0 Then alert( menu.GetText( result ) )
result = menu.MsgBox( "Header", "Body", eeCommandLinks Or eeIconExclamation )
If result <> 0 Then alert( menu.GetText( result ) )
result = menu.MsgBox( "Header", "Body", eeRadioButtons Or eeIconStop Or eeHideStopMacro )
If result <> 0 Then alert( menu.GetText( result ) )
```

## 버전

EmEditor Professional 버전 20.9 이상에서 지원됩니다.
