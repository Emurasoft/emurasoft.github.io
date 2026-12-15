# getData 메서드 (clipboardData 개체)

클립보드에서 지정된 형식의 데이터를 검색합니다.

### \[JavaScript\]

```javascript
sData = clipboardData.getData( sDataFormat, iPos );
```

### \[VBScript\]

```vbscript
sData = clipboardData.getData( sDataFormat, iPos )
```

## 매개 변수

`sDataFormat`

다음 데이터 형식 값 중 하나 이상을 지정하는 문자열입니다.

|  |  |
| --- | --- |
| Text | 텍스트 형식을 지정합니다. |
| LineText | 줄 텍스트 형식을 지정합니다. |
| BoxText | 박스 텍스트 형식을 지정합니다. |
| Cell | 셀 형식을 지정합니다. |
| html | HTML 형식을 지정합니다. |

LineText, BoxText 또는 Cell을 지정했는데 데이터가 해당 형식이 아니면 빈 문자열이 반환됩니다.

`iPos`

선택 사항입니다. 이전 클립보드 데이터를 검색하려는 경우 클립보드 기록 내의 위치를 지정합니다. -1이거나 생략하면 현재 데이터가 검색됩니다. `sDataFormat` 매개 변수에 "html"을 지정한 경우 이 값은 0 또는 -1이어야 합니다.

## 예시

### \[JavaScript\]

```javascript
str = clipboardData.getData("Text");
```

### \[VBScript\]

```vbscript
str = clipboardData.getData("Text")
```

다음 매크로는 클립보드 기록을 표시하며, 항목을 선택하면 해당 텍스트를 삽입합니다.

### \[JavaScript\]

```javascript
menu = CreatePopupMenu();
i = 0;
do {
str = clipboardData.getData("text", i);
if( str.length == 0 ) break;
str = str.substr( 0, 40 )
menu.Add( str, i + 100 );
i++;
} while( 1 );
result = menu.Track( 0 );
if( result != 0 ) {
s = clipboardData.getData("text", result - 100);
document.write( s );
}
```

다음 매크로는 클립보드 내용을 HTML 형식으로 붙여 넣습니다.

### \[JavaScript\]

```javascript
str = clipboardData.getData("html");
document.selection.Text = str;
```

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
