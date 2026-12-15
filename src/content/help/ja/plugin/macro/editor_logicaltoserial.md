# Editor\_LogicalToSerial

論理座標をシリアル位置に変換します。このインライン関数を使うか、または [EE\_LOGICAL\_TO\_SERIAL メッセージ](../message/ee_logical_to_serial) を直接送ることができます。

```cpp
UINT_PTR Editor_LogicalToSerial( HWND hwnd, POINT_PTR* pptLogical );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pptLogical`

論理座標を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

## 戻り値

シリアル位置を返します。
