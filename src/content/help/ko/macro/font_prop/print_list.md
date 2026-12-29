# PrintList 속성 (FontProp 개체)

인쇄용 [FontList 컬렉션](../font_list/index)을 검색합니다.

### \[JavaScript\]

```javascript
list = object.PrintList;
```

### \[VBScript\]

```vbscript
Set list = object.PrintList
```

## 예시

### \[JavaScript\]

다음 예시는 인쇄에 다른 글꼴을 사용합니다.

```javascript
cfg = document.Config;
cfg.Font.SameFontPrint = false;
cfg.Font.PrintList.Item( eeFontNormal ).Name = "Courier New";
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
