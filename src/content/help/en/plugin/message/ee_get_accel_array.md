# EE\_GET\_ACCEL\_ARRAY

Retrieves the array of the shortcut keys. You can send this message explicitly or by using the [Editor\_GetAccelArray](../macro/editor_getaccelarray) inline function.

```cpp
EE_GET_ACCEL_ARRAY
wParam = (UINT) nBufSize;
lParam = (ACCEL*) pAccel;
```

## Parameters

`nBufSize`

Specifies the size of the buffer, in ACCEL, that will receive the shortcut key arrays. If this is smaller than the required size, nothing is copied. If this is 0, `pAccel` can be NULL.

`pAccel`

Specifies the pointer to the buffer that receives the array of the ACCEL structures.

## Return Values

The return value is the size of the buffer, in ACCEL, that is needed to receive the shortcut key arrays.

## Version

Supported on EmEditor Version 7.00 or later.
