# HighlightList 컬렉션

HighlightList 컬렉션은 [HighlightItem 개체](../highlight_item/index)의 컬렉션을 제공합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Count`](count) | 목록에 있는 단어 수를 검색합니다. |
| [`Item`](item) | 지정된 인덱스의 [HighlightItem 개체](../highlight_item/index)를 검색합니다. |

## 메서드

| 메서드 | 설명 |
| --- | --- |
| [`Add`](add) | 강조 표시할 단어를 추가합니다. |
| [`Remove`](remove) | 목록에서 단어를 제거합니다. |

## 예시

### \[JavaScript\]

```javascript
list = new Enumerator( document.Config.Highlight.List );
for( ; !list.atEnd(); list.moveNext() ){
item = list.item();
alert( item.Name );
}
```

### \[VBScript\]

```vbscript
For Each item In document.Config.Highlight.List
alert item.Name
Next
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
add
count
item
remove
```
