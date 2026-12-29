# CUSTOM\_BAR\_INFO

Used by [Editor\_CustomBarOpen](../macro/editor_custombaropen) inline function ( [EE\_CUSTOM\_BAR\_OPEN](../message/ee_custom_bar_open) message).

```cpp
typedef struct _CUSTOM_BAR_INFO {
	size_t cbSize;
	HWND hwndCustomBar;
	HWND hwndClient;
	LPCWSTR pszTitle;
	int iPos;
} CUSTOM_BAR_INFO;
```

## Members

`cbSize`

\[in\] Size of this data structure, in bytes. Set this member to sizeof( CUSTOM\_BAR\_INFO ) before sending the EE\_CUSTOM\_BAR\_OPEN message.

`hwndCustomBar`

\[out\] The handle to the custom bar window will be stored when the EE\_CUSTOM\_BAR\_OPEN message succeeds. It is not stored if the custom bar of the same client window is already open.

`hwndClient`

\[in\] The handle to the Client window.

`pszTitle`

\[in\] The string used for the custom bar title.

`iPos`

\[in\] The custom bar initial position.

| Value | Meaning |
| --- | --- |
| CUSTOM\_BAR\_LEFT (0) | The left side of the window. |
| CUSTOM\_BAR\_TOP (1) | The top of the window. |
| CUSTOM\_BAR\_RIGHT (2) | The right side of the window. |
| CUSTOM\_BAR\_BOTTOM (3) | The bottom of the window. |

## Version

Supported on EmEditor Professional Version 6.00 or later.
