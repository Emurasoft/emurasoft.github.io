# FontList 컬렉션

FontList 컬렉션은 [FontItem 개체](../font_item/index)의 컬렉션을 제공합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Count`](count) | 항목 수를 검색합니다. |
| [`Item`](item) | 지정된 인덱스의 [FontItem 개체](../font_item/index)를 검색합니다. |

## 예시

### \[JavaScript\]

다음 예시는 현재 글꼴을 "Consolas", 15로 설정합니다.

```javascript
cfg = document.Config;
fontprop = cfg.Font;
displaylist = fontprop.DisplayList;
nCategory = document.FontCategory;
ft = displaylist.Item(nCategory + 1);
ft.Name = "Consolas";
ft.Size = 15;
ft.Bold = false;
ft.Italic = false;
cfg.Save();
```

다음 예시는 현재 글꼴 이름과 크기를 검색하여 표시합니다.

```javascript
cfg = document.Config;
fontprop = cfg.Font;
displaylist = fontprop.DisplayList;
nCategory = document.FontCategory;
ft = displaylist.Item(nCategory + 1);
alert( ft.Name + ", " + ft.Size );
```

다음 예시는 각 글꼴 범주의 글꼴을 검색합니다.

```javascript
list = new Enumerator( document.Config.Font.DisplayList );
for( ; !list.atEnd(); list.moveNext() ){
    item = list.item();
    alert( item.Name );
}
```

### \[VBScript\]

다음 예시는 각 글꼴 범주의 글꼴을 검색합니다.

```vbscript
For Each item In document.Config.Font.DisplayList
    alert item.Name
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
