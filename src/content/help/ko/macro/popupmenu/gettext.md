# GetText 메서드 (PopupMenu 개체)

식별자로 지정한 메뉴 항목의 텍스트 문자열을 검색합니다.

### \[JavaScript\]

```javascript
strText = popupmenu.GetText( id );
```

### \[VBScript\]

```vbscript
strText = popupmenu.GetText( id )
```

## 매개 변수

`id`

[Add 메서드](add)로 지정한 메뉴 항목의 정수 식별자입니다.

## 참고

해당 식별자를 가진 메뉴 항목이 없으면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 항목의 텍스트를 표시합니다.

```javascript
menu = CreatePopupMenu();
menu.Add( "Red", 1 );
menu.Add( "Blue", 2 );
alert( menu.GetText( 2 ) );
```

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
