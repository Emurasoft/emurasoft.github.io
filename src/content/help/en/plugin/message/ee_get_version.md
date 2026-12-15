# EE\_GET\_VERSION

Returns the version number. You can send this message explicitly or by using
the [Editor\_GetVersion](../macro/editor_getversion)
inline function.

```cpp
EE_GET_VERSION
wParam = pnProductType;
lParam = 0;
```

## Parameters

`pnProductType`

Specifies a pointer to an integer value. This message returns one of the
following values.

| Value | Meaning |
| --- | --- |
| VERSION\_PRO | EmEditor Professional |
| VERSION\_FREE | EmEditor Free |

## Return Values

Returns the version number as major × 10000 + minor × 1000 + revision. For instance, if the version number is 25.1.907, the return value will be 251907.
