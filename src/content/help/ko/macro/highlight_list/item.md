# Item 속성 (HighlightList 컬렉션)

지정된 인덱스의 [HighlightItem 개체](../highlight_item/index)를 검색합니다.

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## 매개 변수

`Index`

항목의 인덱스를 1부터 시작하는 정수로 지정하거나, 항목의 이름을 문자열로 지정합니다(대/소문자 구분 안 함).

## 예시

### \[JavaScript\]

다음 예시는 "TODO"의 색 번호를 표시합니다.

```javascript
alert( document.Config.Highlight.List.Item( "TODO" ).Color );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
