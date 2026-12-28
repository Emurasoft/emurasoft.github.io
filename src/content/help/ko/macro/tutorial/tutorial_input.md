# 입력 요청 (튜토리얼)

## 텍스트를 입력받으려면

[`prompt` 메서드](../window/window_prompt)는 텍스트 상자를 표시합니다. 다음 매크로는 단어를 입력받고 그 단어가 몇 번 나타나는지 표시합니다.

```javascript
str = prompt( "개수를 셀 단어:", document.selection.Text );
if( str != "" ) {
	n = document.selection.Find( str, eeFindCount | eeFindReplaceOnlyWord );
	alert( n );
}
```

사용자가 **취소**를 클릭하면 이 메서드는 빈 문자열을 반환합니다.

## 질문하려면

[`confirm` 메서드](../window/window_confirm)는 **확인**과 **취소**를 표시하고, **확인**을 클릭하면 true를 반환합니다.

```javascript
if( confirm( "모든 줄을 정렬하시겠습니까?" ) ) {
	document.Sort( "A+", 0 );
}
```

## 선택 항목의 목록을 표시하려면

[`PopupMenu` 개체](../popupmenu/index)는 커서 위치에 메뉴를 표시합니다.

```javascript
menu = CreatePopupMenu();
menu.Add( "대문자로", 1 );
menu.Add( "소문자로", 2 );
n = menu.Track( 0 );
if( n == 1 ) {
	document.selection.ChangeCase( eeCaseUpperCase );
}
else if( n == 2 ) {
	document.selection.ChangeCase( eeCaseLowerCase );
}
```

`Track` 메서드는 선택한 항목의 번호를 반환합니다. 사용자가 아무것도 선택하지 않으면 0을 반환합니다.

## 파일을 선택하게 하려면

```javascript
strFile = editor.FileDialog( eeFileDialogOpen );
if( strFile != "" ) {
	editor.OpenFile( strFile, 0, eeOpenAllowNewWindow );
}
```

제목과 파일 형식을 지정하는 방법은 [`FileDialog` 메서드](../editor/filedialog)를 참조하십시오.
