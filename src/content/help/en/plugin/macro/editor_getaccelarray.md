# Editor\_GetAccelArray

Retrieves the array of the shortcut keys. You can use this inline function
or explicitly send the [EE\_GET\_ACCEL\_ARRAY](../message/ee_get_accel_array) message.

```cpp
UINT Editor_GetAccelArray( HWND hwnd, ACCEL* pAccel, UINT nBufSize );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nBufSize`

Specifies the size of the buffer, in ACCEL, that will receive the shortcut key arrays. If this is smaller than the required size, nothing is copied. If this is 0, `pAccel` can be NULL.

`pAccel`

Specifies the pointer to the buffer that receives the array of the ACCEL structures.

## Return Values

The return value is the size of the buffer, in ACCEL, that is needed to  receive the shortcut key arrays.

## Examples

The following example displays the number of shortcut keys of the configuration that use the CTRL key.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nSize = Editor_GetAccelArray( hwndView, NULL, 0 );
	std::vector<ACCEL> aAccel( nSize );
	Editor_GetAccelArray( hwndView, aAccel.data(), nSize );
	int nCount = 0;
	for( const ACCEL& accel : aAccel ){
		if( accel.fVirt & FCONTROL )  nCount++;
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%d shortcut keys use the CTRL key.", nCount );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Version 7.00 or later.
