# DisplayList 컬렉션

DisplayList 컬렉션은 [DisplayItem 개체](../display_item/index)의 컬렉션을 제공합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Count`](count) | 항목 수를 검색합니다. |
| [`Item`](item) | 지정된 인덱스의 [DisplayItem 개체](../display_item/index)를 검색합니다. |

## 예시

### \[JavaScript\]

```javascript
list = new Enumerator( document.Config.Display.ColorList );
for( ; !list.atEnd(); list.moveNext() ){
item = list.item();
alert( item.TextColor );
}
```

### \[VBScript\]

```vbscript
For Each item In document.Config.Display.ColorList
alert item.TextColor
Next
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
count
item
```
