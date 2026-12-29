# INFO\_EX\_DATA

Used by [`EE_INFO_EX` message](../message/ee_info_ex).

```cpp
typedef struct _INFO_EX_DATA {
	UINT cbSize;
	UINT nCmd;
	HEEDOC hDoc;
	LPARAM lParam;
} INFO_EX_DATA;
```

## Fields

`cbSize`

Must be sizeof(INFO\_EX\_DATA).

`nCmd`

Specifies a parameter to retrieve or set. Please see the
[`EE_INFO` message](../message/ee_info) for the list of commands.

`hDoc`

Specifies the handle to the target document. If NULL is specified, the currently active document will be targeted. This field may not be used depending on `nCmd`. The document must still be open in the frame window.

`lParam`

Depends on the parameter specified.

## Version

Supported on EmEditor Professional Version 21.8 or later.
