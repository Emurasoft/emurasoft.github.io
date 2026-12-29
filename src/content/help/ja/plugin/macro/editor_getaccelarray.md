# Editor\_GetAccelArray

ショートカット キーの配列を取得します。このインライン関数を使うか、または [EE\_GET\_ACCEL\_ARRAY メッセージ](../message/ee_get_accel_array) を直接送ることができます。

```cpp
UINT Editor_GetAccelArray( HWND hwnd, ACCEL* pAccel, UINT nBufSize );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nBufSize`

ショートカット キーの配列を取得するバッファーのサイズを ACCEL 単位で指定します。必要なサイズより小さい場合、何もコピーされません。0 を指定する場合、`pAccel` は NULL にすることができます。

`pAccel`

ACCEL 構造体の配列を取得するバッファーへのポインターを指定します。

## 戻り値

ショートカット キーの配列を取得するのに必要なバッファーのサイズを ACCEL 単位で返します。

## 例

次の例では、構成のショートカット キーのうち、Ctrl キーを使用するものの数を表示します。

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

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 7.00 以上で利用できます。
