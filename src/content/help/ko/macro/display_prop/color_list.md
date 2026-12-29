# ColorList 속성 (DisplayProp 개체)

색 목록의 [`DisplayList` 컬렉션](../display_list/index)을 검색합니다.

### \[JavaScript\]

```javascript
list = object.ColorList;
```

### \[VBScript\]

```vbscript
Set list = object.ColorList
```

## 예시

### \[JavaScript\]

다음 예시는 주석의 텍스트 색을 녹색으로 변경합니다.

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorComment ).TextColor = 128 << 8;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
