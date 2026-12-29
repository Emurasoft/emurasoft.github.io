# Add 메서드 (HighlightList 컬렉션)

강조 표시할 단어를 추가합니다.

### \[JavaScript\]

```javascript
list.Add( sName, nColor, bWord, bRightSide, bRightAll, bCase, bInsideTag, bRegExp );
```

### \[VBScript\]

```vbscript
list.Add sName, nColor, bWord, bRightSide, bRightAll, bCase, bInsideTag, bRegExp
```

## 매개 변수

`sName`

추가할 항목의 이름을 지정합니다.

`nColor`

강조 표시할 문자열의 색을 지정합니다. 값은 [Color 속성](../highlight_item/color)을 참조하십시오.

`bWord`

구성 속성의 [**강조 표시 (1)** 페이지](../../dlg/properties/highlight1/index)에 있는 **전체 단어만** 체크 박스에 해당합니다.

`bRightSide`

구성 속성의 [**강조 표시 (1)** 페이지](../../dlg/properties/highlight1/index)에 있는 **오른쪽 강조 표시** 체크 박스에 해당합니다.

`bRightAll`

구성 속성의 [**강조 표시 (1)** 페이지](../../dlg/properties/highlight1/index)에 있는 **오른쪽 모두 강조 표시** 체크 박스에 해당합니다.

`bCase`

구성 속성의 [**강조 표시 (1)** 페이지](../../dlg/properties/highlight1/index)에 있는 **대/소문자 구분** 체크 박스에 해당합니다.

`bInsideTag`

구성 속성의 [**강조 표시 (1)** 페이지](../../dlg/properties/highlight1/index)에 있는 **태그 내부만** 체크 박스에 해당합니다.

`bRegExp`

구성 속성의 [**강조 표시 (1)** 페이지](../../dlg/properties/highlight1/index)에 있는 **정규식** 체크 박스에 해당합니다.

## 예시

### \[JavaScript\]

다음 예시는 "ERROR"부터 줄의 끝까지 강조 표시합니다.

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Highlight.List.Add( "ERROR", 1, true, false, true, true, false, false );
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
