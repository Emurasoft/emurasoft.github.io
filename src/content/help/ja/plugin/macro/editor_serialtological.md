# Editor\_SerialToLogical

シリアル位置を論理座標に変換します。このインライン関数を使うか、または [EE\_SERIAL\_TO\_LOGICAL メッセージ](../message/ee_serial_to_logical) を直接送ることができます。

```cpp
void Editor_SerialToLogical( HWND hwnd, UINT_PTR nSerial, POINT_PTR* pptLogical );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nSerial`

シリアル位置を指定します。

`pptLogical`

論理座標を格納するための [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

## 戻り値

戻り値は利用されません。
