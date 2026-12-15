# SearchColors Property (DisplayProp Object)

Corresponds to the **Search**
**Colors** text box in the [**Display** page](../../dlg/properties/display/index) of Configuration Properties.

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

## Remarks

The value can be from 0 to 30. A value outside this range raises an error. Setting this property also changes the number of items in the [SearchList](search_list) collection.

## Version

Supported on EmEditor Professional Version 7.00 or later.
