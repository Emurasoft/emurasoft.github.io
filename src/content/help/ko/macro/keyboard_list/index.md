# KeyboardList 컬렉션

KeyboardList 컬렉션은 [KeyboardItem 개체](../keyboard_item/index)의 컬렉션을 제공합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Count`](count) | 바로 가기 키의 수를 검색합니다. |
| [`Item`](item) | 지정된 인덱스의 [KeyboardItem 개체](../keyboard_item/index)를 검색합니다. |

## 메서드

| 메서드 | 설명 |
| --- | --- |
| [`Add`](add) | 바로 가기 키를 추가합니다. |
| [`Remove`](remove) | 바로 가기 키를 제거합니다. |

## 예시

### \[JavaScript\]

```javascript
list = new Enumerator( document.Config.Keyboard.List );
for( ; !list.atEnd(); list.moveNext() ){
item = list.item();
alert( item.Key );
}
```

### \[VBScript\]

```vbscript
For Each item In document.Config.Keyboard.List
alert item.Key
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
