# Add 메서드 (PopupMenu 개체)

메뉴의 끝에 새 항목을 추가합니다.

### \[JavaScript\]

```javascript
popupmenu.Add( strText, id[, flags] );
```

### \[VBScript\]

```vbscript
popupmenu.Add strText, id[, flags]
```

## 매개 변수

`strText`

표시할 텍스트를 지정합니다. `flags` 매개 변수에 eeMenuSeparator를 설정한 경우 빈 문자열을 지정해야 합니다.

`id`

새 메뉴 항목의 식별자를 지정합니다. Track 메서드는 이 식별자를 반환 값으로 사용합니다. `flags` 매개 변수에 eeMenuSeparator를 설정한 경우 0을 지정해야 합니다.

`flags`

선택 사항입니다. 항목의 상태를 지정합니다. 다음 플래그를 지정할 수 있습니다.

|  |  |
| --- | --- |
| eeMenuChecked | 메뉴 항목 옆에 확인 표시를 합니다. |
| eeMenuGrayed | 메뉴 항목을 사용할 수 없게 하고 회색으로 표시하여 선택할 수 없게 합니다. |
| eeMenuSeparator | 가로 구분선을 그립니다. 이 플래그는 다른 플래그와 함께 사용할 수 없습니다. |

## 예시

### \[JavaScript\]

다음 예시는 항목 두 개와 그 사이에 구분선이 있는 메뉴를 표시합니다.

```javascript
menu = CreatePopupMenu();
menu.Add( "Upper case", 1 );
menu.Add( "", 0, eeMenuSeparator );
menu.Add( "Lower case", 2 );
result = menu.Track( eePosMouse );
if( result == 1 ) {
	document.selection.ChangeCase( eeCaseUpperCase );
}
else if( result == 2 ) {
	document.selection.ChangeCase( eeCaseLowerCase );
}
```

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
