# Editor\_DevToView

デバイス座標 (クライアント座標) を表示座標に変換します。このインライン関数を使うか、または
[EE\_DEV\_TO\_VIEW](../message/ee_dev_to_view) メッセージを直接送ることができます。

```cpp
void Editor_DevToView( HWND hwnd, POINT_PTR* pptDev, POINT_PTR* pptView );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウハンドルを指定します。

`pptDev`

デバイス座標を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

`pptView`

表示座標を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

## 戻り値

戻り値は利用されません。
