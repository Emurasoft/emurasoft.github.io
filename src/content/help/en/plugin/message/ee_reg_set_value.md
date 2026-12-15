# EE\_REG\_SET\_VALUE

Sets a value into the Registry or an INI file depending on the EmEditor settings. You can send this message explicitly or
by using the [Editor\_RegSetValue](../macro/editor_regsetvalue) inline function.

```cpp
EE_REG_SET_VALUE
wParam = 0;
(REG_SET_VALUE_INFO*)lParam = pRegSetValueInfo;
```

## Parameters

`pRegSetValueInfo`

Pointer to the [REG\_SET\_VALUE\_INFO structure](../structure/reg_set_value_info). The `cbSize` member must be sizeof(REG\_SET\_VALUE\_INFO); otherwise, the message does nothing and returns zero.

## Return Values

If the message succeeds, the return value is ERROR\_SUCCESS.

If the message fails, the return value is a nonzero error code defined in Winerror.h.

## Version

Supported on EmEditor Version 7.00 or later.
