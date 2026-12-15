# Editor\_ViewToLogical

表示座標を論理座標に変換します。このインライン関数を使うか、または [EE\_VIEW\_TO\_LOGICAL メッセージ](../message/ee_view_to_logical) を直接送ることができます。

```cpp
void Editor_ViewToLogical( HWND hwnd, const POINT_PTR* pptView, POINT_PTR* pptLogical );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pptView`

表示座標を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

`pptLogical`

論理座標を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

## 戻り値

戻り値は利用されません。
