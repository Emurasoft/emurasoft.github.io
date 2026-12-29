# EE\_VIEW\_TO\_LOGICAL

表示座標を論理座標に変換します。このメッセージを直接送るか、または [Editor\_ViewToLogical インライン関数](../macro/editor_viewtological) を使うことができます。

```cpp
EE_VIEW_TO_LOGICAL
wParam = (WPARAM) (POINT_PTR*) pptView;
lParam = (LPARAM) (POINT_PTR*) pptLogical;
```

## パラメーター

`pptView`

表示座標を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

`pptLogical`

変換後の論理座標を受け取る [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

## 戻り値

戻り値は利用されません。
