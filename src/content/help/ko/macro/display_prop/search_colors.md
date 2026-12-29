# SearchColors 속성 (DisplayProp 개체)

최근에 검색한 문자열 중 몇 개를 서로 다른 색으로 강조 표시할지 지정합니다. 구성 속성의 [**디스플레이** 페이지](../../dlg/properties/display/index)에 있는 **검색 색상** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
n = object.SearchColors;
object.SearchColors = n;
```

### \[VBScript\]

```vbscript
n = object.SearchColors
object.SearchColors = n
```

## 참고

값은 0부터 30까지 지정할 수 있습니다. 이 범위를 벗어난 값을 지정하면 오류가 발생합니다. 이 속성을 설정하면 [SearchList](search_list) 컬렉션의 항목 수도 바뀝니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Display.SearchColors = 8;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
