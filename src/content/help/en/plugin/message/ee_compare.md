# EE\_COMPARE

Compares two documents. You can send this message explicitly or use
the [Editor\_Compare](../macro/editor_compare) inline function.

```cpp
EE_COMPARE
wParam = (WPARAM) (COMPARE_INFO*) pCompareInfo;
lParam = 0;
```

## Parameters

`pCompareInfo`

Pointer to the [COMPARE\_INFO](../structure/compare_info) structure.

## Return Value

The return value can be one of the following values. The return value is a negative value if an error occurs.

| Value | Meaning |
| --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | Cannot find the first document. |
| E\_DOCUMENT\_2\_NOT\_FOUND | Cannot find the second document. |
| E\_FAIL | Unspecified error. |
| E\_NOT\_MDI | Tabs must be enabled. |
| E\_ABORT | Aborted by a user. |
| E\_INVALIDARG | The combination of flags is not valid. |
| S\_OK | The comparison was reset (COMPARE\_RESET). |
| S\_DIFF | Two documents are NOT identical. |
| S\_MATCHED | Two documents are identical. |
| S\_MATCHED\_IGNORED | Two documents are identical except for ignored places. |

## Version

Supported on EmEditor Professional Version 17.7 or later.
