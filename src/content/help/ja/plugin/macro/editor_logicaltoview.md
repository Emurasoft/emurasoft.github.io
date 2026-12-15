# Editor\_LogicalToView

論理座標を表示座標に変換します。このインライン関数を使うか、または [EE\_LOGICAL\_TO\_VIEW メッセージ](../message/ee_logical_to_view) を直接送ることができます。

```cpp
void Editor_LogicalToView( HWND hwnd, POINT_PTR* pptLogical, POINT_PTR* pptView );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pptLogical`

論理座標を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

`pptView`

表示座標を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

## 戻り値

戻り値は利用されません。
