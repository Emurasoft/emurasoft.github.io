# Editor\_GetAccelArray

ショートカット キーの配列を取得します。このインライン関数を使うか、または [EE\_GET\_ACCEL\_ARRAY メッセージ](../message/ee_get_accel_array) を直接送ることができます。

```cpp
UINT Editor_GetAccelArray( HWND hwnd, ACCEL* pAccel, UINT nBufSize );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nBufSize`

ショートカット キーの配列を取得するバッファーのサイズを ACCEL 単位で指定します。

`pAccel`

ACCEL 構造体の配列を取得するバッファーへのポインターを指定します。

## 戻り値

ショートカット キーの配列を取得するのに必要なバッファーのサイズを ACCEL 単位で返されます。

## バージョン

Version 7.00 以上で利用できます。
